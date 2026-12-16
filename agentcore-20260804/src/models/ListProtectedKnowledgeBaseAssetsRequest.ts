// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProtectedKnowledgeBaseAssetsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries to return on a single page. Maximum value: 100. Default value: 20. Only undeleted protected assets are included in the response.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first query. To retrieve the next page, pass the nextToken value returned in the previous response.
   * 
   * @example
   * opaque-next-token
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

