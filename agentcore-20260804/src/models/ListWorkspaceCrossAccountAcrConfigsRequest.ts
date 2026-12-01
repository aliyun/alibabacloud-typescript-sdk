// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspaceCrossAccountAcrConfigsRequest extends $dara.Model {
  /**
   * @remarks
   * Performs a case-insensitive substring match by instance name, instance ID, or role ARN. Leading and trailing spaces are trimmed. An empty string queries all records.
   * 
   * @example
   * acr-pull
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of results returned per page. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token returned from the previous page. Omit this parameter for the first page. The same query conditions are used for the next page.
   * 
   * @example
   * opaque-cursor
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      keyword: 'keyword',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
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

