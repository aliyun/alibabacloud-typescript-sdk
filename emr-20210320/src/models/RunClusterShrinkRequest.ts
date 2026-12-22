// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunClusterShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The application configurations. The array element count N ranges from 1 to 1000.
   */
  applicationConfigsShrink?: string;
  /**
   * @remarks
   * The list of applications. The array element count N ranges from 1 to 100.
   * 
   * This parameter is required.
   */
  applicationsShrink?: string;
  /**
   * @remarks
   * The bootstrap script array. The array element count N ranges from 1 to 10.
   */
  bootstrapScriptsShrink?: string;
  /**
   * @remarks
   * The client token for idempotence. Calls with the same client token return the same result, and a maximum of one cluster is created for the same client token.
   * 
   * @example
   * A7D960FA-6DBA-5E07-8746-A63E3E4D****
   */
  clientToken?: string;
  /**
   * @remarks
   * The cluster name. The name must be 1 to 128 characters in length. It must start with a letter or a Chinese character and cannot start with http:// or https://. It can contain Chinese characters, English letters, digits, colons (:), underscores (_), periods (.), and hyphens (-).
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
   * - DATALAKE: new data lake
   * - OLAP: data analytics
   * - DATAFLOW: real-time data streaming
   * - DATASERVING: data serving
   * - CUSTOM: custom colocation cluster
   * - HADOOP: legacy data lake (deprecated, use the new data lake)
   * 
   * If you create an EMR cluster for the first time after 17:00 on December 19, 2022 (UTC+8), you cannot select the HADOOP, DATA_SCIENCE, PRESTO, or ZOOKEEPER cluster type.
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
   * - true: Enabled.
   * - false: Disabled.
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
   * - NORMAL (default): Non-high-availability deployment. The cluster has one master node.
   * - HA: High-availability deployment. High-availability deployment requires at least three master nodes.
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
   * The node attributes. This parameter specifies the basic attributes of all ECS nodes in the cluster.
   */
  nodeAttributesShrink?: string;
  /**
   * @remarks
   * The node group configuration array. The array element count N ranges from 1 to 100.
   * 
   * This parameter is required.
   */
  nodeGroupsShrink?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * - PayAsYouGo: pay-as-you-go
   * - Subscription: subscription
   * 
   * Default value: PayAsYouGo.
   * 
   * @example
   * PayAsYouGo
   */
  paymentType?: string;
  /**
   * @remarks
   * The list of coupons. The array element count N ranges from 1 to 100.
   */
  promotionsShrink?: string;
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
   * The Kerberos security mode of the cluster. Valid values:
   * - NORMAL (default): Normal mode. Safe mode is not enabled.
   * - KERBEROS: Safe mode. Safe mode is enabled.
   * 
   * @example
   * NORMAL
   */
  securityMode?: string;
  /**
   * @remarks
   * The subscription configuration. This parameter is required when PaymentType is set to Subscription.
   */
  subscriptionConfigShrink?: string;
  /**
   * @remarks
   * The tags. Valid values of N: 0 to 20.
   */
  tagsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      applicationConfigsShrink: 'ApplicationConfigs',
      applicationsShrink: 'Applications',
      bootstrapScriptsShrink: 'BootstrapScripts',
      clientToken: 'ClientToken',
      clusterName: 'ClusterName',
      clusterType: 'ClusterType',
      deletionProtection: 'DeletionProtection',
      deployMode: 'DeployMode',
      description: 'Description',
      nodeAttributesShrink: 'NodeAttributes',
      nodeGroupsShrink: 'NodeGroups',
      paymentType: 'PaymentType',
      promotionsShrink: 'Promotions',
      regionId: 'RegionId',
      releaseVersion: 'ReleaseVersion',
      resourceGroupId: 'ResourceGroupId',
      securityMode: 'SecurityMode',
      subscriptionConfigShrink: 'SubscriptionConfig',
      tagsShrink: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationConfigsShrink: 'string',
      applicationsShrink: 'string',
      bootstrapScriptsShrink: 'string',
      clientToken: 'string',
      clusterName: 'string',
      clusterType: 'string',
      deletionProtection: 'boolean',
      deployMode: 'string',
      description: 'string',
      nodeAttributesShrink: 'string',
      nodeGroupsShrink: 'string',
      paymentType: 'string',
      promotionsShrink: 'string',
      regionId: 'string',
      releaseVersion: 'string',
      resourceGroupId: 'string',
      securityMode: 'string',
      subscriptionConfigShrink: 'string',
      tagsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

