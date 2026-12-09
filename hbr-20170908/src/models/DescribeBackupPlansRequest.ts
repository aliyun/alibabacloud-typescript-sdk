// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBackupPlansRequestFilters extends $dara.Model {
  /**
   * @remarks
   * The key of the query filter. Valid values:
   * 
   * - **regionId**: The region ID.
   * - **planId**: The plan ID.
   * - **sourceType**: The backup source type.
   * - **vaultId**: The vault ID.
   * - **instanceName**: The instance name.
   * - **instanceId**: The instance ID.
   * - **planName**: The plan name.
   * 
   * @example
   * vaultId
   */
  key?: string;
  /**
   * @remarks
   * The values to match in the query filter.
   * 
   * @example
   * ["v-*********************"]
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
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

export class DescribeBackupPlansRequest extends $dara.Model {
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
   * The query filters.
   */
  filters?: DescribeBackupPlansRequestFilters[];
  /**
   * @remarks
   * The number of the page to return. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Minimum value: 1. Maximum value: 99. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The data source type. Valid values:
   * 
   * - **ECS_FILE**: ECS files.
   * - **OSS**: Alibaba Cloud OSS.
   * - **NAS**: Alibaba Cloud NAS.
   * - **OTS**: Alibaba Cloud Tablestore.
   * - **UDM_ECS**: Alibaba Cloud ECS instances.
   * - **SYNC**: Data synchronization.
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
      sourceType: 'SourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edition: 'string',
      filters: { 'type': 'array', 'itemType': DescribeBackupPlansRequestFilters },
      pageNumber: 'number',
      pageSize: 'number',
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

