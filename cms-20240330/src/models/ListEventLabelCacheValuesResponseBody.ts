// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEventLabelCacheValuesResponseBody extends $dara.Model {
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
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * 8FDE2569-626B-5176-9844-28877A*****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of all matched tag values.
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      requestId: 'requestId',
      values: 'values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      requestId: 'string',
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

