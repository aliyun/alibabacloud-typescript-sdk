// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSourceServersRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the Server Migration Center (SMC) resource. Valid values of N: 1 to 20.
   * 
   * The tag key cannot be an empty string. The tag key can be up to 64 characters in length. It cannot start with aliyun or acs:, and cannot contain http:// or https://.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the SMC resource. Valid values of N: 1 to 20.
   * 
   * The tag value can be an empty string. The tag value can be up to 64 characters in length, and cannot contain http:// or https://.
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

export class DescribeSourceServersRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the migration job.
   * 
   * @example
   * j-bp19vlwm0tyigbmj****
   */
  jobId?: string;
  /**
   * @remarks
   * The name of the migration source. The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It cannot start with http:// or https://. It can contain digits, colons (:), underscores (_), and hyphens (-).
   * 
   * Default value: empty.
   * 
   * @example
   * testSourceServerName
   */
  name?: string;
  ownerId?: number;
  /**
   * @remarks
   * The page number of the returned migration source list. Pages start from page 1.
   * 
   * Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The paging Settings for the number of entries to return on each page in a paged query. Maximum value: 50.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The type of the associated job.
   */
  relatedJobType?: string[];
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
   * The IDs of the migration sources. You can specify multiple IDs.
   * 
   * @example
   * s-bp1e2fsl57knvuug****
   */
  sourceId?: string[];
  /**
   * @remarks
   * The status of the migration source. Valid values:
   * 
   * - Unavailable: The migration source is unavailable, including offline and error states.
   * - Available: The migration source is online.
   * - InUse: The migration source is being migrated.
   * - Deleting: The migration source is being deleted.
   * 
   * @example
   * Available
   */
  state?: string;
  /**
   * @remarks
   * The tags.
   */
  tag?: DescribeSourceServersRequestTag[];
  /**
   * @remarks
   * The ID of the workgroup.
   * 
   * @example
   * w-bp1ja22kdqphehlj****
   */
  workgroupId?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      name: 'Name',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      relatedJobType: 'RelatedJobType',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      sourceId: 'SourceId',
      state: 'State',
      tag: 'Tag',
      workgroupId: 'WorkgroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      name: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      relatedJobType: { 'type': 'array', 'itemType': 'string' },
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      sourceId: { 'type': 'array', 'itemType': 'string' },
      state: 'string',
      tag: { 'type': 'array', 'itemType': DescribeSourceServersRequestTag },
      workgroupId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.relatedJobType)) {
      $dara.Model.validateArray(this.relatedJobType);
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

