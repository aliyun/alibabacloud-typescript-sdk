// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMatchedResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The data returned by the API operation.
   * 
   * @example
   * []
   */
  data?: any;
  /**
   * @remarks
   * The maximum number of entries in the result set. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. If the value is empty, no more results are available.
   * 
   * @example
   * 1d2db86sca4384811e0b5e8707e68181f
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 26F62CED-1E0E-51AA-B8EB-BCD61C5B0C50
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'any',
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

