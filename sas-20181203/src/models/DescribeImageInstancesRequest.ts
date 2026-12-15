// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * Sets the conditions for searching assets. This parameter is in JSON format and includes the following fields:
   * - **name**: The search field.
   * - **value**: The value of the search field.
   * - **logicalExp**: The logical relationship between multiple values of the search field. Valid values:
   *     - **OR**: The logical relationship between multiple values is OR.
   *     - **AND**: The logical relationship between multiple values is AND.
   * > You can call the [DescribeImageCriteria](~~DescribeImageCriteria~~) operation to query the supported search conditions.
   * 
   * @example
   * [{"name":"instanceId","value":"390100182","logicalExp":"AND"}]
   */
  criteria?: string;
  /**
   * @remarks
   * The page number of the page to return. Pages start from page **1**. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Sets the logical relationship between multiple search conditions. Valid values:
   * 
   * - **OR**: The logical relationship between multiple search conditions is OR.
   * - **AND**: The logical relationship between multiple search conditions is AND.
   * 
   * @example
   * OR
   */
  logicalExp?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query. Default value: 20. If this parameter is left empty, 20 entries are returned by default. Do not leave this parameter empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether the image has been scanned. Valid values:
   * - **true**: Scanned.
   * - **false**: Not scanned.
   * 
   * @example
   * true
   */
  scanned?: boolean;
  /**
   * @remarks
   * The sort field. Valid values: ALARM_COUNT, VUL_COUNT, HC_COUNT, and LAST_SUCCESSFUL_SCAN_TIME. If this parameter is not specified, the images are sorted in descending order of update time.
   * 
   * @example
   * LAST_SUCCESSFUL_SCAN_TIME
   */
  sortField?: string;
  /**
   * @remarks
   * The sort order. Valid values: ASC and DESC. This parameter must be specified together with SortField. If SortField is specified and this parameter is not, the default value is DESC.
   * 
   * @example
   * DESC
   */
  sortOrder?: string;
  static names(): { [key: string]: string } {
    return {
      criteria: 'Criteria',
      currentPage: 'CurrentPage',
      logicalExp: 'LogicalExp',
      pageSize: 'PageSize',
      scanned: 'Scanned',
      sortField: 'SortField',
      sortOrder: 'SortOrder',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteria: 'string',
      currentPage: 'number',
      logicalExp: 'string',
      pageSize: 'number',
      scanned: 'boolean',
      sortField: 'string',
      sortOrder: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

