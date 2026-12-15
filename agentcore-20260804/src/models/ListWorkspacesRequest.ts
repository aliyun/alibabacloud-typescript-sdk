// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspacesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records to return per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The cursor used to query the next page.
   * 
   * @example
   * d29ya3NwYWNlLW9mZnNldDoyMA
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the resource group. If you specify this parameter, only workspaces that belong to the resource group are returned.
   * 
   * @example
   * rg-acfm1234567890
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The number of workspaces to skip.
   * 
   * @example
   * 0
   */
  skip?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      resourceGroupId: 'resourceGroupId',
      skip: 'skip',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      resourceGroupId: 'string',
      skip: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

