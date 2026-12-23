// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLoopieThreadDataRequest extends $dara.Model {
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
   * The pagination token. Omit this parameter in the first query. For subsequent queries, set this parameter to the nextToken value returned in the previous response for the same session.
   * 
   * @example
   * token-example-001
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

