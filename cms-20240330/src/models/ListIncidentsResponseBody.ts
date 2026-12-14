// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IncidentForView } from "./IncidentForView";


export class ListIncidentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The incident list data.
   */
  incidentList?: IncidentForView[];
  /**
   * @remarks
   * The maximum number of records returned for the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * aW5jaWRlbnQtbmV4dC1wYWdlLTI=
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 8FDE2569-626B-5176-9844-28877A*****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 5
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      incidentList: 'incidentList',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      incidentList: { 'type': 'array', 'itemType': IncidentForView },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.incidentList)) {
      $dara.Model.validateArray(this.incidentList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

