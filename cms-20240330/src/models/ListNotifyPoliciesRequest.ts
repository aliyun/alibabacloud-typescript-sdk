// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNotifyPoliciesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries to return for the request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The keyword used to fuzzy filter policy names.
   * 
   * @example
   * prod-alert
   */
  name?: string;
  /**
   * @remarks
   * The pagination token. Leave this parameter empty for the first page. For subsequent pages, pass the nextToken value returned from the previous page.
   * 
   * @example
   * eyJjdXJzb3IiOjEwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The field by which to sort the results. Valid values include createTime, updateTime, and name.
   * 
   * @example
   * createTime
   */
  orderBy?: string;
  /**
   * @remarks
   * Specifies the sort order of the query results. Valid values:
   * 
   * - `asc`: Ascending order.
   * - `desc`: Descending order.
   * 
   * @example
   * asc
   */
  orderDesc?: string;
  /**
   * @remarks
   * The workspace ID, which is used to isolate notification policy resources for different business workspaces.
   * 
   * This parameter is required.
   * 
   * @example
   * default-cms-xxxx-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      name: 'name',
      nextToken: 'nextToken',
      orderBy: 'orderBy',
      orderDesc: 'orderDesc',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      name: 'string',
      nextToken: 'string',
      orderBy: 'string',
      orderDesc: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

