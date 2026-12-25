// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageRepoDetailListRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the conditions for searching assets. This parameter is in JSON format and includes the following fields:
   * - **name**: The search field.
   * - **value**: The value of the search field.
   * - **logicalExp**: The logical relationship among multiple search field values. Valid values:
   *     - **OR**: Indicates an OR relationship among multiple search field values.
   *     - **AND**: Indicates an AND relationship among multiple search field values.
   * > You can call the [DescribeImageRepoCriteria](~~DescribeImageRepoCriteria~~) operation to query the supported search conditions.
   * 
   * @example
   * [{"name":"vulStatus","value":"YES","logicalExp":"AND"}]
   */
  criteria?: string;
  /**
   * @remarks
   * The page number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies the logical relationship among multiple search conditions. Valid values:
   * - **OR**: Indicates an OR relationship among multiple search conditions.
   * - **AND**: Indicates an AND relationship among multiple search conditions.
   * 
   * @example
   * OR
   */
  logicalExp?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in paging. The default number of entries per page is 20. If this parameter is left empty, 20 entries are returned by default.
   * > Specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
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
   * The sort order. Valid values: ASC and DESC. Default value: DESC when SortField is specified.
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

