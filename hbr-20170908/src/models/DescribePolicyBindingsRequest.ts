// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePolicyBindingsRequestFilters extends $dara.Model {
  /**
   * @remarks
   * The key in the query filter. Valid values:
   * - **PolicyId**: The backup policy ID.
   * - **DataSourceId**: The ECS instance ID.
   * - **DataSourceType**: The data source type.
   * 
   * @example
   * DataSourceType
   */
  key?: string;
  /**
   * @remarks
   * The matching method. Default value: IN. This parameter specifies the matching operator for the key and value in the filter. Valid values:
   * - **EQUAL**: Equal to.
   * - **NOT_EQUAL**: Not equal to.
   * - **GREATER_THAN**: Greater than.
   * - **GREATER_THAN_OR_EQUAL**: Greater than or equal to.
   * - **LESS_THAN**: Less than.
   * - **LESS_THAN_OR_EQUAL**: Less than or equal to.
   * - **BETWEEN**: Within a range. The value is a JSON array in the `[lower_bound,upper_bound]` format.
   * - **IN**: In a set. The value is an array.
   * 
   * @example
   * IN
   */
  operator?: string;
  /**
   * @remarks
   * The values to be matched in the query filter.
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

export class DescribePolicyBindingsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of data source IDs.
   */
  dataSourceIds?: string[];
  /**
   * @remarks
   * The query filters.
   */
  filters?: DescribePolicyBindingsRequestFilters[];
  /**
   * @remarks
   * The number of results returned per query. Valid values: 10 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to retrieve the next page of policy and data source bindings.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a
   */
  nextToken?: string;
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * po-000************hky
   */
  policyId?: string;
  /**
   * @remarks
   * The data source type. Valid values:
   * - **UDM_ECS**: ECS instance backup.
   * - **OSS**: OSS backup.
   * - **NAS**: Alibaba Cloud NAS backup.
   * - **COMMON_NAS**: On-premises NAS backup.
   * - **ECS_FILE**: ECS File Backup Standard Edition.
   * - **File**: On-premises file backup.
   * - **COMMON_FILE_SYSTEM**: CPFS backup.
   * - **OTS**: Tablestore backup.
   * - **CPFS**: Agentless CPFS backup.
   * 
   * @example
   * UDM_ECS
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceIds: 'DataSourceIds',
      filters: 'Filters',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      policyId: 'PolicyId',
      sourceType: 'SourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceIds: { 'type': 'array', 'itemType': 'string' },
      filters: { 'type': 'array', 'itemType': DescribePolicyBindingsRequestFilters },
      maxResults: 'number',
      nextToken: 'string',
      policyId: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataSourceIds)) {
      $dara.Model.validateArray(this.dataSourceIds);
    }
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

