// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeGroupedContainerInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The conditions for searching assets. The value is in JSON format. Separate multiple conditions with commas (,). Example: `[{"name":"riskStatus","value":"YES"},{"name":"riskLevel","value":"2"}]`.
   * > You can search for assets by using conditions such as the instance ID, instance name, VPC ID, region, and public IP address. You can call the [DescribeCriteria](~~DescribeCriteria~~) operation to query the supported search conditions.
   * 
   * @example
   * [{"name":"riskStatus","value":"YES"},{"name":"riskLevel","value":"2"}]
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
   * The search condition for different group types. Specify the search condition based on the value of GroupField:
   * - If **GroupField** is set to **pod**, specify the name of the pod to query.
   * - If **GroupField** is set to **appName**, specify the name of the application to query.
   * - If **GroupField** is set to **namespace**, specify the namespace to query.
   * - If **GroupField** is set to **clusterId**, specify the ID of the cluster to query.
   * - If **GroupField** is set to **image**, specify the name of the image to query.
   * > Fuzzy search is supported for all the preceding search conditions.
   * 
   * @example
   * cas-adad-qeqwe
   */
  fieldValue?: string;
  /**
   * @remarks
   * The group type to query. Valid values:
   * - **pod**: pod.
   * - **appName**: application name.
   * - **namespace**: namespace.
   * - **clusterId**: cluster ID.
   * - **image**: image.
   * 
   * This parameter is required.
   * 
   * @example
   * pod
   */
  groupField?: string;
  /**
   * @remarks
   * Specifies whether to enable the unified multi-cloud directory. This parameter takes effect only when GroupField is set to clusterId. If this parameter is omitted or set to false, the historical query logic is used.
   */
  includeMulticloud?: boolean;
  /**
   * @remarks
   * The logical relationship among multiple search conditions. Valid values:
   * - **OR**: The logical relationship among multiple conditions is **OR**.
   * - **AND**: The logical relationship among multiple conditions is **AND**.
   * 
   * @example
   * OR
   */
  logicalExp?: string;
  /**
   * @remarks
   * Settings for paging in a paged query, specifying the number of container assets to return on each page. Default value: **20**, which indicates that 20 container asset entries are displayed on each page.
   * > Do not leave PageSize empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      criteria: 'Criteria',
      currentPage: 'CurrentPage',
      fieldValue: 'FieldValue',
      groupField: 'GroupField',
      includeMulticloud: 'IncludeMulticloud',
      logicalExp: 'LogicalExp',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteria: 'string',
      currentPage: 'number',
      fieldValue: 'string',
      groupField: 'string',
      includeMulticloud: 'boolean',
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

