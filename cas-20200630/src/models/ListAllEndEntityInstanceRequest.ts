// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAllEndEntityInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the instance list.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries to return in this request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to start the next query. If NextToken is empty, no more results are available.
   * 
   * @example
   * 1d2db86sca4384811e0b5e8707e68181f
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the parent instance.
   * 
   * This parameter is actually required. If it is not provided, the API returns MissingParameter.ParentId (400).
   * 
   * The resource type and acquisition method (console list) corresponding to this integer ID.
   * 
   * @example
   * 37633
   */
  parentId?: number;
  /**
   * @remarks
   * Specifies whether to include billing type information in the response. Valid values:
   * - **0**: Do not include.
   * - **1**: Include.
   * 
   * @example
   * 9
   */
  recursiveChildren?: number;
  /**
   * @remarks
   * The maximum number of entries to return on each page during a paged query.
   * 
   * @example
   * 20
   */
  showSize?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      parentId: 'ParentId',
      recursiveChildren: 'RecursiveChildren',
      showSize: 'ShowSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      maxResults: 'number',
      nextToken: 'string',
      parentId: 'number',
      recursiveChildren: 'number',
      showSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

