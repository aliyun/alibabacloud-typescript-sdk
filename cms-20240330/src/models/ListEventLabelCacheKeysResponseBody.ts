// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEventLabelCacheKeysResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of all matched tag keys.
   */
  keys?: string[];
  /**
   * @remarks
   * The maximum number of results returned for the current request.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * E5B1D3D4-BB28-5996-8AD2-***********
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      keys: 'keys',
      maxResults: 'maxResults',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keys: { 'type': 'array', 'itemType': 'string' },
      maxResults: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.keys)) {
      $dara.Model.validateArray(this.keys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

