// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLoopieThreadDataResponseBody extends $dara.Model {
  /**
   * @remarks
   * The session history records on the current page. Each record can contain a group of messages.
   * 
   * @example
   * [{"messages":[{"role":"user","contents":[{"type":"text","value":"List the datasets in the current workspace"}]}]}]
   */
  data?: { [key: string]: any }[];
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
   * The pagination token for the next page. If this value is not empty, use it as the nextToken parameter in the next request. If this value is not returned or is empty, stop pagination.
   * 
   * @example
   * token-example-002
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  /**
   * @remarks
   * The session ID.
   * 
   * @example
   * thread-abc123
   */
  threadId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      threadId: 'threadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      threadId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

