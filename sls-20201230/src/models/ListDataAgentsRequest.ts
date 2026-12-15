// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataAgentsRequest extends $dara.Model {
  /**
   * @remarks
   * The search keyword for fuzzy filtering. Performs case-insensitive substring matching against the name, display name, or description. The maximum length is 256 characters, not bytes. If not specified, no filtering is applied.
   * 
   * @example
   * Order
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of results to return in a single call. Valid values: 1 to 100. If the value exceeds the valid range, the server truncates it to the boundary value.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor. Pass the nextToken returned in the previous response as is. Do not specify this parameter for the first page. This value is an opaque string and its format is an implementation detail. Do not parse or construct it.
   * 
   * @example
   * MjAyNi0wOC0xNFQxMDowMDowM1oAbXktYWdlbnQ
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

