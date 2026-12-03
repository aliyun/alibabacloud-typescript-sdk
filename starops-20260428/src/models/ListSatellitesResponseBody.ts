// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSatellitesResponseBodySatellites extends $dara.Model {
  /**
   * @remarks
   * The creation time in ISO 8601 format (UTC), accurate to seconds.
   * 
   * @example
   * 2026-10-13T08:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the environment agent. If not set, the value is an empty string.
   * 
   * @example
   * Environment agent in the production network
   */
  description?: string;
  /**
   * @remarks
   * The ID of the environment agent.
   * 
   * @example
   * sat-0123456789abcdef
   */
  satelliteId?: string;
  /**
   * @remarks
   * The name of the environment agent.
   * 
   * @example
   * prod-network
   */
  satelliteName?: string;
  /**
   * @remarks
   * The last update time in ISO 8601 format (UTC), accurate to seconds.
   * 
   * @example
   * 2026-10-13T08:00:00Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      description: 'description',
      satelliteId: 'satelliteId',
      satelliteName: 'satelliteName',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      satelliteId: 'string',
      satelliteName: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatellitesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries per page used for this query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. An empty string indicates that no more results are available.
   * 
   * @example
   * example-next-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0E5B3C2A-1D4F-4A6B-8C9D-7E1F2A3B4C5D
   */
  requestId?: string;
  /**
   * @remarks
   * The list of environment agents. Bound tokens are not included.
   */
  satellites?: ListSatellitesResponseBodySatellites[];
  /**
   * @remarks
   * The total number of environment agents.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      satellites: 'satellites',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      satellites: { 'type': 'array', 'itemType': ListSatellitesResponseBodySatellites },
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.satellites)) {
      $dara.Model.validateArray(this.satellites);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

