// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAssumableCloudAccountRolesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to also query roles authorized through permission templates. Default value: false, which means only directly authorized roles are queried. If set to true, the results of both authorization methods are merged, deduplicated by role ID, and paginated. The same setting must be used for each page turn.
   * 
   * @example
   * false
   */
  includePermissionTemplateRoles?: boolean;
  /**
   * @remarks
   * The maximum number of roles to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Do not pass this parameter in the first query. For subsequent requests, pass the nextToken returned from the previous page as is. Do not pass this parameter when switching the query mode.
   * 
   * @example
   * NTxxxxxexample
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      includePermissionTemplateRoles: 'includePermissionTemplateRoles',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      includePermissionTemplateRoles: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

