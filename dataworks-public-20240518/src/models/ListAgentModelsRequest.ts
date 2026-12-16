// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentModelsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of results per page. If omitted or set to 0, the default value 50 is used. If the value exceeds 100, 100 is used. A negative value returns a parameter error.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first request. For subsequent requests, use the NextToken returned from the previous page. If the token becomes invalid due to directory changes, query again from the first page.
   * 
   * @example
   * cXdlbjMuOC1tYXg
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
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

