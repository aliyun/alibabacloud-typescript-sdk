// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeContainerInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the conditions for searching for assets. This parameter is in JSON format. Pay attention to the case sensitivity when you specify this parameter. The parameter includes the following fields:
   * 
   * - **name**: the search item.
   * - **value**: the value of the search item.
   * - **logicalExp**: the logical relationship between multiple search items. Valid values:
   *     - **OR**: specifies an OR relationship between multiple conditions.
   *     - **AND**: specifies an AND relationship between multiple conditions.
   * > You can search for assets by using conditions such as container ID, cluster ID, cluster name, cluster type, risk level, and region. You can call the [DescribeContainerCriteria](~~DescribeContainerCriteria~~) operation to query the supported search conditions.
   * 
   * @example
   * [{"name":"flag","value":"0|8","logicalExp":"AND"},{"name":"ecsType","value":"!8","logicalExp":"AND"}][{"name":"clusterType","value":"NotManagedKubernetes","logicalExp":"AND"}]
   */
  criteria?: string;
  /**
   * @remarks
   * Specifies the page number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies the logical relationship between multiple search conditions. Valid values:
   * - **OR**: specifies an OR relationship between multiple conditions.
   * - **AND**: specifies an AND relationship between multiple conditions.
   * 
   * @example
   * AND
   */
  logicalExp?: string;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page in a paging query. Default value: 20. If this parameter is left empty, 20 entries are returned by default.
   * > Specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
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

