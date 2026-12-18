// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDtsJobsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the DTS dedicated cluster.
   * 
   * @example
   * dtscluster_atyl3b5214uk***
   */
  dedicatedClusterId?: string;
  /**
   * @remarks
   * The type of the destination database instance.
   * 
   * @example
   * RDS
   */
  destProductType?: string;
  /**
   * @remarks
   * The environment tag of the DTS instance. Valid values:
   * - **normal**: Normal.
   * - **online**: Online.
   * 
   * @example
   * normal
   */
  dtsBisLabel?: string;
  /**
   * @remarks
   * The ID of the data migration, data synchronization, or change tracking instance.
   * > Separate multiple instance IDs with commas (,). Make sure that the **JobType** parameter is set as expected.
   * 
   * @example
   * dtsi03e3zty16i****
   */
  dtsInstanceId?: string;
  /**
   * @remarks
   * The ID of the data migration, data synchronization, or change tracking task.
   * 
   * >  - Separate multiple task IDs with commas (,). Make sure that the **JobType** parameter is set as expected.
   * - This parameter does not fully support exact filtering by DtsJobId. To query the details of a single task by DtsJobId, call the [DescribeDtsJobDetail](https://help.aliyun.com/document_detail/208925.html) operation.
   * 
   * @example
   * qa110wq5r93hb49
   */
  dtsJobId?: string;
  /**
   * @remarks
   * The ID of the DTS task.
   * > Generally, you do not need to specify this parameter.
   * 
   * @example
   * pk13r731m****
   */
  groupId?: string;
  /**
   * @remarks
   * The ID of the source or destination database instance corresponding to the **InstanceType** request parameter.
   * 
   * @example
   * rm-bp1966yuut4w3****
   */
  instanceId?: string;
  /**
   * @remarks
   * The type of the source or destination database instance.
   * 
   * @example
   * RDS
   */
  instanceType?: string;
  /**
   * @remarks
   * The task type of the DTS instance. Valid values:
   * - **MIGRATION**: Data migration (default).
   * - **SYNC**: Data synchronization.
   * - **SUBSCRIBE**: Change tracking.
   * 
   * @example
   * MIGRATION
   */
  jobType?: string;
  /**
   * @remarks
   * Specifies the sorting basis for the instances when the response contains multiple DTS instances. Valid values:
   * 
   * - **CreateTime**: Sorts by the creation time of the tasks.
   * - **FinishTime**: Sorts by the completion time of the tasks.
   * - **duLimit** (dedicated cluster tasks): Sorts by the upper limit of DUs used by the DTS tasks. This value is supported only for dedicated clusters.
   * 
   * > You can also specify the **OrderDirection** parameter to set the sort order to ascending or descending.
   * 
   * @example
   * CreateTime
   */
  orderColumn?: string;
  /**
   * @remarks
   * Specifies the sort order of the instances. Valid values:
   * 
   * - **ASC**: Ascending order.
   * - **DESC**: Descending order (default).
   * 
   * @example
   * ASC
   */
  orderDirection?: string;
  ownerId?: string;
  /**
   * @remarks
   * The page number. The value must be greater than **0** and cannot exceed the maximum value of the Integer data type. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: **10**, **20**, and **30**. Default value: **20**. Maximum value: **30**.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The specific content of the query condition.
   * > You must specify the **Type** parameter in advance to define the query condition.
   * 
   * @example
   * dtspk3f13r731m****
   */
  params?: string;
  /**
   * @remarks
   * The region where the DTS instance resides. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated.
   * 
   * @example
   * None
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmzawhxxc****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The type of the source database instance.
   * 
   * @example
   * RDS
   */
  srcProductType?: string;
  /**
   * @remarks
   * The status of the DTS instance. Valid values:
   * 
   * Status of a data migration task:
   * - **NotStarted**: Not started.
   * - **Prechecking**: Prechecking.
   * - **PrecheckFailed**: Precheck failed.
   * - **PreCheckPass**: Precheck passed.
   * - **NotConfigured**: Not configured.
   * - **Migrating**: Migrating.
   * - **Suspending**: Suspending.
   * - **MigrationFailed**: Migration failed.
   * - **Finished**: Completed.
   * - **Retrying**: Retrying.
   * - **Upgrade**: Upgrading.
   * - **Locked**: Locked.
   * - **Downgrade**: Downgrading.
   * 
   * Status of a data synchronization task:
   * - **NotStarted**: Not started.
   * - **Prechecking**: Prechecking.
   * - **PrecheckFailed**: Precheck failed.
   * - **PreCheckPass**: Precheck passed.
   * - **NotConfigured**: Not configured.
   * - **Initializing**: Initial synchronization in progress.
   * - **InitializeFailed**: Initial synchronization failed.
   * - **Synchronizing**: Synchronizing.
   * - **Failed**: Synchronization failed.
   * - **Suspending**: Suspending.
   * - **Modifying**: Modifying synchronization objects.
   * - **Finished**: Completed.
   * - **Retrying**: Retrying.
   * - **Upgrade**: Upgrading.
   * - **Locked**: Locked.
   * - **Downgrade**: Downgrading.
   * 
   * Status of a change tracking task:
   * - **NotConfigured**: Not configured.
   * - **NotStarted**: Not started.
   * - **Prechecking**: Prechecking.
   * - **PrecheckFailed**: Precheck failed.
   * - **PreCheckPass**: Precheck passed.
   * - **Starting**: Starting.
   * - **Normal**: Normal.
   * - **Retrying**: Retrying.
   * - **Abnormal**: Abnormal.
   * - **Upgrade**: Upgrading.
   * - **Locked**: Locked.
   * - **Downgrade**: Downgrading.
   * 
   * @example
   * Migrating
   */
  status?: string;
  /**
   * @remarks
   * The tag search condition in JSON format.
   * > You can call the **ListTagResources** operation to query the keys and values of tags.
   * 
   * @example
   * [     {         \"key\": \"testK\",         \"value\": \"testV\"     }  ]
   */
  tags?: string;
  /**
   * @remarks
   * Specifies the query condition. Valid values:
   * 
   * - **instance**: queries by DTS instance ID.
   * - **name**: queries by DTS instance name. Fuzzy match is supported.
   * - **srcRds**: queries by the ID of the source RDS instance.
   * - **rds**: queries by the ID of the destination RDS instance.
   * 
   * > You must specify the **Params** parameter to define the specific content of the query condition.
   * 
   * @example
   * instance
   */
  type?: string;
  /**
   * @remarks
   * Specifies whether to exclude task objects from the response parameters (the **DbObject** parameter is not returned). Valid values:
   * 
   * - **true**: Yes. The **DbObject** parameter is not included in the response.
   * - **false**: No. The **DbObject** parameter is included in the response, which can improve the response speed of the operation.
   * 
   * @example
   * true
   */
  withoutDbList?: boolean;
  /**
   * @remarks
   * Specifies whether the task is a seamless integration (Zero-ETL) task. Valid values:
   * 
   * - **false**: No.
   * - **true**: Yes.
   * 
   * @example
   * false
   */
  zeroEtlJob?: boolean;
  static names(): { [key: string]: string } {
    return {
      dedicatedClusterId: 'DedicatedClusterId',
      destProductType: 'DestProductType',
      dtsBisLabel: 'DtsBisLabel',
      dtsInstanceId: 'DtsInstanceId',
      dtsJobId: 'DtsJobId',
      groupId: 'GroupId',
      instanceId: 'InstanceId',
      instanceType: 'InstanceType',
      jobType: 'JobType',
      orderColumn: 'OrderColumn',
      orderDirection: 'OrderDirection',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      params: 'Params',
      region: 'Region',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      srcProductType: 'SrcProductType',
      status: 'Status',
      tags: 'Tags',
      type: 'Type',
      withoutDbList: 'WithoutDbList',
      zeroEtlJob: 'ZeroEtlJob',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dedicatedClusterId: 'string',
      destProductType: 'string',
      dtsBisLabel: 'string',
      dtsInstanceId: 'string',
      dtsJobId: 'string',
      groupId: 'string',
      instanceId: 'string',
      instanceType: 'string',
      jobType: 'string',
      orderColumn: 'string',
      orderDirection: 'string',
      ownerId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      params: 'string',
      region: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      srcProductType: 'string',
      status: 'string',
      tags: 'string',
      type: 'string',
      withoutDbList: 'boolean',
      zeroEtlJob: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

