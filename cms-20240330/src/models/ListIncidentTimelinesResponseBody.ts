// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IncidentTimelineForView } from "./IncidentTimelineForView";


export class ListIncidentTimelinesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records returned for the current request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to retrieve the next page of results. To query the next page, pass this value as the nextToken request parameter.
   * 
   * @example
   * dGltZWxpbmUtcGFnZS1leGFtcGxl
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * A1234567-1234-1234-1234-123456789012
   */
  requestId?: string;
  /**
   * @remarks
   * The list of incident timeline events.
   */
  timelineList?: IncidentTimelineForView[];
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 5
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      timelineList: 'timelineList',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      timelineList: { 'type': 'array', 'itemType': IncidentTimelineForView },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.timelineList)) {
      $dara.Model.validateArray(this.timelineList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

