// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListReplicaEdgeSupportedResponseBodySupportedRegionsZones extends $dara.Model {
  /**
   * @remarks
   * Specifies whether replication time control (RTC) is supported.
   * 
   * @example
   * false
   */
  supportRtc?: boolean;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-i
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      supportRtc: 'SupportRtc',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      supportRtc: 'boolean',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListReplicaEdgeSupportedResponseBodySupportedRegions extends $dara.Model {
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The collection of zone information.
   */
  zones?: ListReplicaEdgeSupportedResponseBodySupportedRegionsZones[];
  static names(): { [key: string]: string } {
    return {
      regionId: 'RegionId',
      zones: 'Zones',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionId: 'string',
      zones: { 'type': 'array', 'itemType': ListReplicaEdgeSupportedResponseBodySupportedRegionsZones },
    };
  }

  validate() {
    if(Array.isArray(this.zones)) {
      $dara.Model.validateArray(this.zones);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListReplicaEdgeSupportedResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries per page for a paged query.
   * 
   * Valid values: 1 to 500.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. An empty NextToken indicates that no more results are available.
   * 
   * @example
   * e71d8a535bd9c****
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 17EE62D8-064E-5404-8B0D-72122478****
   */
  requestId?: string;
  /**
   * @remarks
   * The collection of region information.
   */
  supportedRegions?: ListReplicaEdgeSupportedResponseBodySupportedRegions[];
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      supportedRegions: 'SupportedRegions',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      supportedRegions: { 'type': 'array', 'itemType': ListReplicaEdgeSupportedResponseBodySupportedRegions },
    };
  }

  validate() {
    if(Array.isArray(this.supportedRegions)) {
      $dara.Model.validateArray(this.supportedRegions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

