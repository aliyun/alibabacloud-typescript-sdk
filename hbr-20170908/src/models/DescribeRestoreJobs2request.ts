// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRestoreJobs2RequestFilters extends $dara.Model {
  /**
   * @remarks
   * The key in the query filter. Valid values:
   *   - **RegionId**: The region ID.
   *   - **PlanId**: Instance ID of the backup plan.
   *   - **JobId**: Instance ID of the backup job.
   *   - **VaultId**: Instance ID of the backup vault.
   *   - **InstanceId**: Instance ID of the ECS instance.
   *   - **Bucket**: The name of the OSS bucket.
   *   - **FileSystemId**: Instance ID of the file system.
   *   - **Status**: The status of the job.
   *   - **CompleteTime**: The completion time of the job.
   * 
   * @example
   * VaultId
   */
  key?: string;
  /**
   * @remarks
   * The matching operator. Default value: IN. This parameter specifies the matching operator for the key and value in the filter. Valid values:
   *   - **EQUAL**: Equal to.
   *   - **NOT_EQUAL**: Not equal to.
   *   - **GREATER_THAN**: Greater than.
   *   - **GREATER_THAN_OR_EQUAL**: Greater than or equal to.
   *   - **LESS_THAN**: Less than.
   *   - **LESS_THAN_OR_EQUAL**: Less than or equal to.
   *   - **BETWEEN**: Between. The value is a JSON array in the `[lower bound, upper bound]` format.
   *   - **IN**: In. The value is an array.
   * 
   * > When you use **CompleteTime** as the key, the IN operator is not supported.
   * 
   * @example
   * IN
   */
  operator?: string;
  /**
   * @remarks
   * The values to match in the query filter.
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      operator: 'Operator',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      operator: 'string',
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeRestoreJobs2Request extends $dara.Model {
  /**
   * @remarks
   * The edition type. Valid values: BASIC and STANDARD. Default value: STANDARD.
   * 
   * @example
   * STANDARD
   */
  edition?: string;
  /**
   * @remarks
   * The key-value pairs in the query filter.
   */
  filters?: DescribeRestoreJobs2RequestFilters[];
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Minimum value: 1. Maximum value: 99. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The type of the restore job. Valid values:
   *   - **ECS_FILE**: Restores data to ECS files.
   *   - **OSS**: Restores data to Alibaba Cloud OSS.
   *   - **NAS**: Restores data to Alibaba Cloud NAS.
   *   - **COMMON_FILE_SYSTEM**: Restores data to Cloud Paralleled File System (CPFS) by using an agent.
   *   - **OTS_TABLE**: Restores data to Alibaba Cloud Tablestore.
   *   - **UDM_ECS_ROLLBACK**: Restores data to an Alibaba Cloud ECS instance.
   *   - **CPFS**: Restores data to CPFS without using an agent.
   * 
   * @example
   * ECS_FILE
   */
  restoreType?: string;
  static names(): { [key: string]: string } {
    return {
      edition: 'Edition',
      filters: 'Filters',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      restoreType: 'RestoreType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edition: 'string',
      filters: { 'type': 'array', 'itemType': DescribeRestoreJobs2RequestFilters },
      pageNumber: 'number',
      pageSize: 'number',
      restoreType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

