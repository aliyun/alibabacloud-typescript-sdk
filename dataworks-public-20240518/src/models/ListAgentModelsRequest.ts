// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentModelsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of results per page. If this parameter is omitted or set to 0, the default value 50 is used. If the value exceeds 100, the value 100 is used. A negative value returns a parameter error.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter in the first request. To retrieve the next page, use the `NextToken` from the previous response. If a change to the directory invalidates the token, start again from the first page.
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

