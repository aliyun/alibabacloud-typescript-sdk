// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEventMetaCacheValuesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of values.
   * 
   * @example
   * ["rule-abc-123","rule-xyz-456"]
   */
  data?: string[];
  /**
   * @remarks
   * The maximum number of entries returned for the current request.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to query the next page. An empty value indicates that the query is complete.
   * 
   * @example
   * eyJ0eXBlIjoiZ3JvdXBieSIsImN1cnNvciI6InJ1bGUteHl6LTQ1NiJ9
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
      data: { 'type': 'array', 'itemType': 'string' },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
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

