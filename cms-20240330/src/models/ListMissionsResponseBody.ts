// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MissionConnectorTarget } from "./MissionConnectorTarget";


export class ListMissionsResponseBodyMissionsNotificationPolicy extends $dara.Model {
  /**
   * @remarks
   * The HIL IM notification channels.
   * 
   * @example
   * {"slack":[{"id":"C0123456789","displayName":"Inspection notification group","targetType":"group"}]}
   */
  hilChannels?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * The ID of the region used by the notification policy. An empty string is returned if it is not configured.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the workspace used by the notification policy. An empty string is returned if it is not configured.
   * 
   * @example
   * ops-demo
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      hilChannels: 'hilChannels',
      region: 'region',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hilChannels: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': MissionConnectorTarget } },
      region: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(this.hilChannels) {
      $dara.Model.validateMap(this.hilChannels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMissionsResponseBodyMissions extends $dara.Model {
  /**
   * @remarks
   * The time when the mission was created. The time is in the ISO 8601 format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2024-01-01T00:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The name of the digital employee associated with the mission.
   * 
   * @example
   * custom-emp
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The display name of the mission.
   * 
   * @example
   * Routine inspection task
   */
  displayName?: string;
  /**
   * @remarks
   * Indicates whether the mission is enabled. A value of true indicates that the mission is enabled. A value of false indicates that the mission is disabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The resource name of the mission.
   * 
   * @example
   * plain-mission
   */
  name?: string;
  /**
   * @remarks
   * The notification policy of the mission, which includes the region, workspace, and human-in-the-loop (HIL) instant messaging notification channels.
   */
  notificationPolicy?: ListMissionsResponseBodyMissionsNotificationPolicy;
  /**
   * @remarks
   * The time when the mission was last updated. The time is in the ISO 8601 format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2024-01-02T00:00:00Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The runtime variables of the mission, returned as an object consisting of variable names and string values.
   * 
   * @example
   * {"workspace":"ops-demo"}
   */
  variables?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      digitalEmployeeName: 'digitalEmployeeName',
      displayName: 'displayName',
      enabled: 'enabled',
      name: 'name',
      notificationPolicy: 'notificationPolicy',
      updateTime: 'updateTime',
      variables: 'variables',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      digitalEmployeeName: 'string',
      displayName: 'string',
      enabled: 'boolean',
      name: 'string',
      notificationPolicy: ListMissionsResponseBodyMissionsNotificationPolicy,
      updateTime: 'string',
      variables: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.notificationPolicy && typeof (this.notificationPolicy as any).validate === 'function') {
      (this.notificationPolicy as any).validate();
    }
    if(this.variables) {
      $dara.Model.validateMap(this.variables);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMissionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of items returned per page in this query.
   * 
   * @example
   * 1
   */
  maxResults?: number;
  /**
   * @remarks
   * The list of missions returned on the current page.
   */
  missions?: ListMissionsResponseBodyMissions[];
  /**
   * @remarks
   * The pagination cursor for the next page. If more results are available, pass this value as the nextToken parameter in the next request. If no more results are available, an empty string is returned.
   * 
   * @example
   * pY4F9_xA2-Vw1Q6R3s0nBA
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request. You can use the ID to locate and troubleshoot call issues.
   * 
   * @example
   * 7C3E1A5B-68E0-4D6C-92BB-8C7D6A1E5D20
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of missions that meet the filter conditions and are visible to the caller, including all pages.
   * 
   * @example
   * 3
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      missions: 'missions',
      nextToken: 'nextToken',
      requestId: 'requestId',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      missions: { 'type': 'array', 'itemType': ListMissionsResponseBodyMissions },
      nextToken: 'string',
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.missions)) {
      $dara.Model.validateArray(this.missions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

