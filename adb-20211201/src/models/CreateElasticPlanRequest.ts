// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateElasticPlanRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable **proportional elastic scaling for Elastic IO Units (EIUs)**.
   * Valid values:
   * - true: Enables the feature. After this feature is enabled, storage resources scale along with compute resources. You cannot specify the target specifications or cron expression.
   * - false: Disables the feature.
   * > - This parameter is required when Type is set to WORKER. Do not specify this parameter when Type is set to EXECUTOR.
   * > - Each cluster supports only one storage elastic plan with proportional elastic scaling for EIUs enabled. After you enable this type of elastic plan, you cannot enable other storage elastic plans.
   * 
   * @example
   * false
   */
  autoScale?: boolean;
  /**
   * @remarks
   * The cron expression that specifies the scaling cycle and scaling time of the elastic plan.
   * 
   * > This parameter is required when the Type parameter is set to EXECUTOR.
   * 
   * @example
   * 0 20 14 * * ?
   */
  cronExpression?: string;
  /**
   * @remarks
   * The cluster ID.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/454250.html) operation to query the cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * amv-wz9509beptiz****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The name of the elastic plan.
   * > The name must be 2 to 30 characters in length. It must start with a letter and can contain only letters, digits, and underscores (_).
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  elasticPlanName?: string;
  /**
   * @remarks
   * Specifies whether to enable the elastic plan immediately after it is created.
   * Valid values:
   * - true: Enables the elastic plan immediately.
   * - false: Does not enable the elastic plan.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The end time.
   * 
   * > Specify the time in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2025-01-01T12:01:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The name of the resource group.
   * 
   * > - If you want to create an elastic plan for an Interactive resource group (that is, an elastic plan for compute resources), you must specify the resource group name. If you want to create an elastic plan for Elastic IO Units (EIUs), you do not need to specify the resource group name.
   * - You can call the [DescribeDBResourceGroup](https://help.aliyun.com/document_detail/459446.html) operation to query the resource group name of a specified cluster.
   * 
   * @example
   * test
   */
  resourceGroupName?: string;
  /**
   * @remarks
   * The start time.
   * 
   * > Specify the time in the yyyy-MM-ddTHH:mm:ssZ format.
   * 
   * @example
   * 2022-01-01T12:01:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The target specifications.
   * > - This parameter is required unless the elastic resource type is **Elastic IO Unit (EIU) elastic plan** and **proportional default scaling for EIUs** is enabled.
   * > - You can call the [DescribeElasticPlanSpecifications](https://help.aliyun.com/document_detail/601278.html) operation to query the supported scaling specifications for elastic plans.
   * 
   * @example
   * 32ACU
   */
  targetSize?: string;
  /**
   * @remarks
   * The type of the elastic plan.
   * Valid values:
   * - EXECUTOR: Interactive resource group, which indicates compute resources.
   * - WORKER: Elastic IO Units (EIUs).
   * 
   * This parameter is required.
   * 
   * @example
   * EXECUTOR
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      autoScale: 'AutoScale',
      cronExpression: 'CronExpression',
      DBClusterId: 'DBClusterId',
      elasticPlanName: 'ElasticPlanName',
      enabled: 'Enabled',
      endTime: 'EndTime',
      resourceGroupName: 'ResourceGroupName',
      startTime: 'StartTime',
      targetSize: 'TargetSize',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoScale: 'boolean',
      cronExpression: 'string',
      DBClusterId: 'string',
      elasticPlanName: 'string',
      enabled: 'boolean',
      endTime: 'string',
      resourceGroupName: 'string',
      startTime: 'string',
      targetSize: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

