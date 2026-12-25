// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSasContainerWebDefenseRuleRequest extends $dara.Model {
  /**
   * @remarks
   * Sets the conditions for searching assets. This parameter is in JSON format and contains the following fields:
   * - **name**: The search field.
   * - **value**: The value of the search field.
   * - **logicalExp**: The logical relationship between multiple values of the search field. Valid values:
   *     - **OR**: The values have an **OR** relationship.
   *     - **AND**: The values have an **AND** relationship.
   * 
   * @example
   * [{\"name\":\"ruleName\",\"value\":\"test-1818\",\"logicalExp\":\"AND\"}]
   */
  criteria?: string;
  /**
   * @remarks
   * The page number of the current page during paging in a paged query. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Sets the logical relationship between multiple search conditions. Valid values:
   * 
   * - **OR**: The search conditions have an **OR** relationship.
   * - **AND**: The search conditions have an **AND** relationship.
   * 
   * @example
   * OR
   */
  logicalExp?: string;
  /**
   * @remarks
   * Settings for paging in a paged query. The number of assets displayed on each page. Default value: **20**, which indicates that 20 assets are displayed on each page.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      criteria: 'Criteria',
      currentPage: 'CurrentPage',
      logicalExp: 'LogicalExp',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteria: 'string',
      currentPage: 'number',
      logicalExp: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

