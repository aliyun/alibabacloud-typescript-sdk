// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSatelliteMachinesResponseBodyMachines extends $dara.Model {
  /**
   * @remarks
   * The time when the machine was bound to the environment agent. The time is in ISO 8601 format (UTC) and accurate to seconds.
   * 
   * @example
   * 2026-10-13T08:00:00Z
   */
  boundAt?: string;
  /**
   * @remarks
   * The list of capabilities reported by the machine. This is an empty array if no capabilities are reported.
   */
  capabilities?: { [key: string]: any }[];
  /**
   * @remarks
   * The time when the machine was last online. The time is in ISO 8601 format (UTC) and accurate to seconds. This is an empty string if the machine has never reported status.
   * 
   * @example
   * 2026-10-13T08:05:00Z
   */
  lastSeenTime?: string;
  /**
   * @remarks
   * The machine ID.
   * 
   * @example
   * c-0123456789abcdef
   */
  machineId?: string;
  /**
   * @remarks
   * The basic information reported by the machine, such as the hostname, IP address, and operating system. This is an empty object if the machine has not reported any information.
   * 
   * @example
   * {"hostname":"prod-host-01","os":"linux","arch":"amd64"}
   */
  machineInfo?: { [key: string]: string };
  /**
   * @remarks
   * The reason why the machine is offline. Valid values: NEVER_REPORTED (the machine has never reported status), DISCONNECTED (the connection is disconnected), and HEARTBEAT_TIMEOUT (the heartbeat timed out). This is an empty string when the machine is online.
   * 
   * @example
   * HEARTBEAT_TIMEOUT
   */
  offlineReason?: string;
  /**
   * @remarks
   * Indicates whether the machine is currently online.
   * 
   * @example
   * true
   */
  online?: boolean;
  static names(): { [key: string]: string } {
    return {
      boundAt: 'boundAt',
      capabilities: 'capabilities',
      lastSeenTime: 'lastSeenTime',
      machineId: 'machineId',
      machineInfo: 'machineInfo',
      offlineReason: 'offlineReason',
      online: 'online',
    };
  }

  static types(): { [key: string]: any } {
    return {
      boundAt: 'string',
      capabilities: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'any' } },
      lastSeenTime: 'string',
      machineId: 'string',
      machineInfo: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      offlineReason: 'string',
      online: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.capabilities)) {
      $dara.Model.validateArray(this.capabilities);
    }
    if(this.machineInfo) {
      $dara.Model.validateMap(this.machineInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteMachinesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of machines bound to the environment agent. Currently, an environment agent can be bound to at most one machine.
   */
  machines?: ListSatelliteMachinesResponseBodyMachines[];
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
   * The total number of bound machines.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      machines: 'machines',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      machines: { 'type': 'array', 'itemType': ListSatelliteMachinesResponseBodyMachines },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.machines)) {
      $dara.Model.validateArray(this.machines);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

