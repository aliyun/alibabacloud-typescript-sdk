// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPoolsRequest extends $dara.Model {
  /**
   * @remarks
   * The number of entries per page for cursor-based pagination. Default value: 10. Maximum value: 100. This parameter is used together with NextToken.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pool name filter for fuzzy match.
   * 
   * @example
   * newNameXXX
   */
  name?: string;
  /**
   * @remarks
   * The pagination cursor. Do not specify this parameter for the first query. For subsequent queries, use the NextToken value returned from the previous call. This parameter and PageNumber are mutually exclusive.
   * 
   * @example
   * a24c3a9cc8e6xxxx
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number. Default value: 1. This parameter and NextToken are mutually exclusive. PageNumber takes precedence.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 100. This parameter is used together with PageNumber.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The pool status filter. Valid values: Creating, Created, Stopping, Stopped, Resuming, and Deleting.
   * 
   * @example
   * Creating
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      name: 'Name',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      name: 'string',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

