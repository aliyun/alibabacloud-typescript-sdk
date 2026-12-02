// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeReplicationJobsRequestTag extends $dara.Model {
  /**
   * @remarks
   * The key of the tag that is added to an SMC resource. Valid values of N: 1 to 20.
   * 
   * The tag key can be an empty string. The tag key can be up to 64 characters in length and cannot contain http:// or https://.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The value of the tag that is added to an SMC resource. Valid values of N: 1 to 20.
   * 
   * The tag value can be an empty string. The tag value can be up to 64 characters in length and cannot contain http:// or https://.
   * 
   * @example
   * TestValue
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeReplicationJobsRequest extends $dara.Model {
  /**
   * @remarks
   * The business status of the migration task. Valid values:
   * 
   * - Preparing: Preparing.
   * - Syncing: Synchronizing.
   * - Processing: Processing.
   * - Cleaning: Cleaning.
   * 
   * @example
   * Preparing
   */
  businessStatus?: string;
  /**
   * @remarks
   * The instance IDs.
   */
  instanceId?: string[];
  /**
   * @remarks
   * The IDs of the migration tasks. Maximum value of N: 50.
   * 
   * @example
   * ["j-bp19vlwm0tyigbmj****"]
   */
  jobId?: string[];
  /**
   * @remarks
   * The type of the migration task. Valid values:
   * 
   * - 0: Server migration.
   * - 1: Operating system migration.
   * - 2: Cross-zone migration.
   * - 3: VMware agentless migration.
   * 
   * @example
   * 0
   */
  jobType?: number;
  /**
   * @remarks
   * The name of the migration task.
   * 
   * @example
   * testMigrationTaskName
   */
  name?: string;
  ownerId?: number;
  /**
   * @remarks
   * The page number of the migration task list in the returned result. Pages start from 1.
   * 
   * Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The paging settings for the number of entries per page in a paged query. Maximum value: 50.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the destination Alibaba Cloud region to which the migration source is migrated.
   * 
   * For example, if you want to migrate a source server to the China (Hangzhou) region, set RegionId to `cn-hangzhou`. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to query the most recent region list.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmw3ty5y7****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The IDs of the migration sources. Maximum value of N: 50.
   * 
   * @example
   * ["s-bp1e2fsl57knvuug****"]
   */
  sourceId?: string[];
  /**
   * @remarks
   * The main status of the migration task. Valid values:
   * 
   * - Ready: Not started.
   * - Running: Running.
   * - Stopped: Paused.
   * - InError: Error.
   * - Finished: Completed.
   * - Waiting: Waiting.
   * - Expired: Expired.
   * - Deleting: Deleting.
   * 
   * @example
   * Ready
   */
  status?: string;
  /**
   * @remarks
   * The tags that are added to Server Migration Center (SMC) resources.
   */
  tag?: DescribeReplicationJobsRequestTag[];
  static names(): { [key: string]: string } {
    return {
      businessStatus: 'BusinessStatus',
      instanceId: 'InstanceId',
      jobId: 'JobId',
      jobType: 'JobType',
      name: 'Name',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      sourceId: 'SourceId',
      status: 'Status',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessStatus: 'string',
      instanceId: { 'type': 'array', 'itemType': 'string' },
      jobId: { 'type': 'array', 'itemType': 'string' },
      jobType: 'number',
      name: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      sourceId: { 'type': 'array', 'itemType': 'string' },
      status: 'string',
      tag: { 'type': 'array', 'itemType': DescribeReplicationJobsRequestTag },
    };
  }

  validate() {
    if(Array.isArray(this.instanceId)) {
      $dara.Model.validateArray(this.instanceId);
    }
    if(Array.isArray(this.jobId)) {
      $dara.Model.validateArray(this.jobId);
    }
    if(Array.isArray(this.sourceId)) {
      $dara.Model.validateArray(this.sourceId);
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

