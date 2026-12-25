// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ListEventMetaCacheAllKeysDataResult } from "./ListEventMetaCacheAllKeysDataResult";


export class ListEventMetaCacheAllKeysResponseBody extends $dara.Model {
  /**
   * @remarks
   * The lists of keys grouped by field type.
   */
  data?: ListEventMetaCacheAllKeysDataResult;
  /**
   * @remarks
   * The actual maximum number of cache keys applied to each type in the current query.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * This operation returns only the first batch of results for each type. The pagination token is empty.
   * 
   * @example
   * 10
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 452faed9-ab3b-4340-8a92-bc7d9b98f17a
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListEventMetaCacheAllKeysDataResult,
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

