// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAuthorizedJobSchedulesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries to return on a single page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor, which can be up to 2,048 characters in length. Do not specify this parameter for the first query. For subsequent queries, keep the filter conditions unchanged and pass the non-null nextToken value returned in the response of the previous page.
   * 
   * @example
   * eyJ2IjoyLCJpZCI6MTIzNDV9
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

