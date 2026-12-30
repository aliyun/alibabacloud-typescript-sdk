// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSqlPatternCompareReportsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the AnalyticDB for MySQL instance.
   * 
   * This parameter is required.
   * 
   * @example
   * am-2ze1234567890****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The number of entries per page for token pagination. Valid values: 1 to 100.
   * 
   * Default value: 50.
   * 
   * > - When you use NextToken to turn pages, this parameter must remain unchanged.
   * > - When you use PageNumber and PageSize for pagination, this parameter does not take effect.
   * > - Use PageNumber and PageSize for pagination.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next page.
   * 
   * > - Do not specify this parameter for the first query. For subsequent queries, pass the NextToken value returned in the previous response.
   * > - Do not use this parameter together with PageNumber or PageSize.
   * > - Use PageNumber and PageSize for pagination.
   * 
   * @example
   * djE6Mjo1MA
   */
  nextToken?: string;
  /**
   * @remarks
   * Sorts the query results by a specified field. The value is a JSON array string, such as `[{"Field":"CreatedAt","Type":"Desc"}]`. The array can contain only one object. Parameters:
   * 
   * - Field: the field by which to sort. Valid values:
   *     - CreatedAt: the time when the report was created.
   *     - StartTime: the start time of Time 1.
   *     - CompareStartTime: the start time of Time 2.
   * - Type: the sort order. The value is not case-sensitive. Valid values:
   *     - Asc: ascending order.
   *     - Desc: descending order.
   * 
   * > If you do not specify this parameter, the results are sorted in descending order of the CreatedAt field by default.
   * 
   * @example
   * [{"Field":"CreatedAt","Type":"Desc"}]
   */
  order?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * Default value: 1.
   * 
   * > This parameter is used together with PageSize. When you specify this parameter, NextToken must be empty.
   * 
   * @example
   * 2
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100.
   * 
   * Default value: 50.
   * 
   * > This parameter is used together with PageNumber. When you specify this parameter, NextToken must be empty.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      order: 'Order',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

