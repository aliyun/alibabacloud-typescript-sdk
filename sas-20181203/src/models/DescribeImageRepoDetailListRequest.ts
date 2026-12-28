// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageRepoDetailListRequest extends $dara.Model {
  /**
   * @remarks
   * Sets the conditions for searching assets. This parameter is in JSON format and contains the following fields:
   * - **name**: the search criterion.
   * - **value**: the value of the search criterion.
   * - **logicalExp**: the logical relationship among multiple search criterion values. Valid values:
   *     - **OR**: The logical relationship among multiple search criterion values is **OR**.
   *     - **AND**: The logical relationship among multiple search criterion values is **AND**.
   * > You can call the [DescribeImageRepoCriteria](~~DescribeImageRepoCriteria~~) operation to query the supported search conditions.
   * 
   * @example
   * [{"name":"vulStatus","value":"YES","logicalExp":"AND"}]
   */
  criteria?: string;
  /**
   * @remarks
   * The number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Sets the logical relationship among multiple search conditions. Valid values:
   * - **OR**: The logical relationship among multiple conditions is **OR**.
   * - **AND**: The logical relationship among multiple conditions is **AND**.
   * 
   * @example
   * OR
   */
  logicalExp?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query. Default value: 20. If this parameter is left empty, 20 entries are returned by default.
   * > Do not leave PageSize empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The sort field. Valid values: HAS_RISK_IMAGE_COUNT, VUL_COUNT, and HC_COUNT. If this parameter is not specified, the repositories are sorted in descending order of repository name.
   * 
   * @example
   * HAS_RISK_IMAGE_COUNT
   */
  sortField?: string;
  /**
   * @remarks
   * The sort order. Valid values: ASC and DESC. If SortField is specified, the default value is DESC.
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
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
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
      resourceDirectoryAccountId: 'number',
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

