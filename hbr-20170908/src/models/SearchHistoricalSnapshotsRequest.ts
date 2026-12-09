// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchHistoricalSnapshotsRequest extends $dara.Model {
  /**
   * @remarks
   * The edition type. Valid values: BASIC and STANDARD. Default value: STANDARD.
   * 
   * @example
   * BASIC
   */
  edition?: string;
  /**
   * @remarks
   * The maximum number of entries to return for this query. If you only want to obtain the total number of entries without retrieving specific data, set Limit to 0. In this case, no entries are returned.
   * 
   * @example
   * 10
   */
  limit?: number;
  /**
   * @remarks
   * The token that is used to retrieve the next page of snapshots.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a****
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort order. Default value: ASC. Valid values:
   * - ASC: ascending order.
   * - DESC: descending order.
   * 
   * @example
   * ASC
   */
  order?: string;
  /**
   * @remarks
   * The query conditions. The following code provides an example of the Query parameter:
   * 
   * ```
   * [
   *   {
   *     "field": "VaultId",
   *     "value": "v-0003rf9m*****qx5",
   *     "operation": "MATCH_TERM"
   *   },
   *   {
   *     "field": "InstanceId",
   *     "value": "i-bp1i20zq2*****e9368m",
   *     "operation": "MATCH_TERM"
   *   },
   *   {
   *     "field": "PlanId",
   *     "value": "plan-0005vk*****gkd1iu4f",
   *     "operation": "MATCH_TERM"
   *   },
   *   {
   *     "field": "CompleteTime",
   *     "value": "1626769913",
   *     "operation": "GREATER_THAN_OR_EQUAL"
   *   }
   * ]
   * ```
   * 
   * - Supported fields:
   * 
   *     - VaultId: required. The vault ID.
   *     - InstanceId: required only when SourceType is set to ECS_FILE. The ECS instance ID.
   *     - Bucket: required only when SourceType is set to OSS. The OSS bucket name.
   *     - FileSystemId: required only when SourceType is set to NAS. The NAS file system ID.
   *     - CreateTime: required only when SourceType is set to NAS. The time when the NAS file system was created.
   *     - CompleteTime: the time when the snapshot was completed.
   *     - PlanId: the backup plan ID.
   * 
   * - Supported operations:
   * 
   *     - MATCH_TERM: exact match.
   *     - GREATER_THAN: greater than.
   *     - GREATER_THAN_OR_EQUAL: greater than or equal to.
   *     - LESS_THAN: less than.
   *     - LESS_THAN_OR_EQUAL: less than or equal to.
   *     - BETWEEN: range. The value is a JSON array in the format of `[lower bound, upper bound]`.
   *     - IN: in a set. The value is an array.
   *     - NOT_IN: not in a set. The value is an array.
   * 
   * @example
   * [   {     "field": "VaultId",     "value": "v-0003rf9m17pap3ltpqx5",     "operation": "MATCH_TERM"   },   {     "field": "InstanceId",     "value": "i-bp1i20zq2wuzdie9368m",     "operation": "MATCH_TERM"   },   {     "field": "PlanId",     "value": "plan-0005vkqhpesqgkd1iu4f",     "operation": "MATCH_TERM"   },   {     "field": "CompleteTime",     "value": 1626769913,     "operation": "GREATER_THAN_OR_EQUAL"   } ]
   */
  query?: any[];
  /**
   * @remarks
   * The field used for sorting.
   * 
   * @example
   * CreatedTime
   */
  sortBy?: string;
  /**
   * @remarks
   * The data source type. Valid values:
   * * **ECS_FILE**: ECS file backup snapshots.
   * * **OSS**: Alibaba Cloud OSS backup snapshots.
   * * **NAS**: Alibaba Cloud NAS backup snapshots.
   * 
   * @example
   * ECS_FILE
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      edition: 'Edition',
      limit: 'Limit',
      nextToken: 'NextToken',
      order: 'Order',
      query: 'Query',
      sortBy: 'SortBy',
      sourceType: 'SourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edition: 'string',
      limit: 'number',
      nextToken: 'string',
      order: 'string',
      query: { 'type': 'array', 'itemType': 'any' },
      sortBy: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.query)) {
      $dara.Model.validateArray(this.query);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

