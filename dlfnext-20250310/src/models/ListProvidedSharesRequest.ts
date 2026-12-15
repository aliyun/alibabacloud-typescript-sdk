// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProvidedSharesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of results to return for the request.
   * 
   * @example
   * 1000
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token that is used to retrieve the next page of results. If the response does not include a token, pass an empty string ("") or an empty character (\"\").
   * 
   * @example
   * ""
   */
  pageToken?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      pageToken: 'pageToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      pageToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

