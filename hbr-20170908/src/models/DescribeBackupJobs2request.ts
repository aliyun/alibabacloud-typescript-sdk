// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBackupJobs2RequestFilters extends $dara.Model {
  /**
   * @remarks
   * The key in the query filter. Valid values:
   * 
   * - **RegionId**: The region ID.
   * - **PlanId**: The backup plan ID.
   * - **JobId**: The backup job ID.
   * - **VaultId**: The vault ID.
   * - **InstanceId**: The ECS instance ID.
   * - **Bucket**: The OSS bucket name.
   * - **FileSystemId**: The file system ID.
   * - **Status**: The job status.
   * - **CreatedTime**: The start time of the job.
   * - **CompleteTime**: The end time of the job.
   * - **InstanceName**: The Tablestore instance name.
   * - **BackupType**: The backup job type. This parameter is required only when SourceType is set to COMMON_NAS.
   * - **ParentId**: The ID of the parent job. This parameter is required when you query subtasks. For example, when SourceType is set to UDM_ECS_DISK, you must specify the ID of a UDM_ECS job.
   * 
   * @example
   * VaultId
   */
  key?: string;
  /**
   * @remarks
   * The matching mode. Default value: IN. This parameter specifies the matching operator for the key and value in the filter. Valid values:
   * 
   * - **EQUAL**: Equal to.
   * - **NOT_EQUAL**: Not equal to.
   * - **GREATER_THAN**: Greater than.
   * - **GREATER_THAN_OR_EQUAL**: Greater than or equal to.
   * - **LESS_THAN**: Less than.
   * - **LESS_THAN_OR_EQUAL**: Less than or equal to.
   * - **BETWEEN**: Between. The value is a JSON array in the `[lower bound, upper bound]` format.
   * - **IN**: In. The value is an array.
   * 
   * > When you use **CompleteTime** as the key, the IN operator is not supported.
   * 
   * @example
   * IN
   */
  operator?: string;
  /**
   * @remarks
   * The values of the query filter.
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

export class DescribeBackupJobs2Request extends $dara.Model {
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
  filters?: DescribeBackupJobs2RequestFilters[];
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
   * The sort direction. Valid values:
   * 
   * - **ASCEND**: Ascending order.
   * - **DESCEND**: Descending order. This is the default value.
   * 
   * @example
   * DESCEND
   */
  sortDirection?: string;
  /**
   * @remarks
   * The data source type. Valid values:
   * 
   * - **ECS_FILE**: ECS File Backup.
   * - **OSS**: Alibaba Cloud OSS.
   * - **NAS**: Alibaba Cloud NAS.
   * - **OTS**: Alibaba Cloud OTS.
   * - **UDM_ECS**: ECS instances.
   * - **UDM_ECS_DISK**: Cloud disk backup sub-nodes for ECS instance backups.
   * - **COMMON_NAS**: General NAS data sources, including archive NAS data sources and on-premises NAS data sources. You must use the Values parameter of Filters to specify the data source type.
   * - **File**: On-premises File Backup.
   * - **SYNC**: Data synchronization.
   * - **COMMON_FILE_SYSTEM**: CPFS backup with agents.
   * - **CPFS**: Agentless CPFS backup.
   * 
   * @example
   * ECS_FILE
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      edition: 'Edition',
      filters: 'Filters',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      sortDirection: 'SortDirection',
      sourceType: 'SourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edition: 'string',
      filters: { 'type': 'array', 'itemType': DescribeBackupJobs2RequestFilters },
      pageNumber: 'number',
      pageSize: 'number',
      sortDirection: 'string',
      sourceType: 'string',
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

