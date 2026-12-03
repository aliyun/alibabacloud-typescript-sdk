// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the conditions for searching assets. This parameter is in JSON format and contains the following fields:
   * - **name**: The search criterion.
   * - **value**: The value of the search criterion.
   * - **logicalExp**: The logical relationship among multiple search criterion values. Valid values:
   *     - **OR**: indicates that the logical relationship among multiple search criterion values is **OR**.
   *     - **AND**: indicates that the logical relationship among multiple search criterion values is **AND**.
   * > You can call the [DescribeImageCriteria](~~DescribeImageCriteria~~) operation to query the supported search criteria.
   * 
   * @example
   * [{"name":"instanceId","value":"390100182","logicalExp":"AND"}]
   */
  criteria?: string;
  /**
   * @remarks
   * Specifies the page number of the page to return. Pages start from page **1**. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies the logical relationship among multiple search criteria. Valid values:
   * 
   * - **OR**: indicates that the logical relationship among multiple search criteria is **OR**.
   * - **AND**: indicates that the logical relationship among multiple search criteria is **AND**.
   * 
   * @example
   * OR
   */
  logicalExp?: string;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page in a paging query. The default number of entries returned per page is 20. If the PageSize parameter is left empty, 20 entries are returned by default.
   * > Specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether the image has been scanned. Valid values:
   * - **true**: The image has been scanned.
   * - **false**: The image has not been scanned.
   * 
   * @example
   * true
   */
  scanned?: boolean;
  static names(): { [key: string]: string } {
    return {
      criteria: 'Criteria',
      currentPage: 'CurrentPage',
      logicalExp: 'LogicalExp',
      pageSize: 'PageSize',
      scanned: 'Scanned',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteria: 'string',
      currentPage: 'number',
      logicalExp: 'string',
      pageSize: 'number',
      scanned: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

