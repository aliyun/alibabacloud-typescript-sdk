// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MissionConnectorTarget } from "./MissionConnectorTarget";


export class ListMissionsResponseBodyMissionsNotificationPolicy extends $dara.Model {
  /**
   * @remarks
   * The mapping of human-in-the-loop (HIL) interactive card receiving targets, grouped by IM platform identifier. The identifiers are in lowercase and support dingtalk, feishu, lark, wecom, slack, and msteams.
   */
  hilChannels?: { [key: string]: MissionConnectorTarget[] };
  /**
   * @remarks
   * The ID of the region associated with the notification policy. It must be specified together with the workspace.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The name of the observability workspace associated with the notification policy. It must be specified together with the region.
   * 
   * @example
   * default-workspace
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
   * The identifier of the Alibaba Cloud service that hosts the mission. This field is read-only and is empty for regular missions.
   * 
   * @example
   * apm
   */
  cloudProduct?: string;
  /**
   * @remarks
   * The time when the mission was created. The time is in the ISO 8601 UTC format (YYYY-MM-DDTHH:mm:ssZ).
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-06-01T08:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The name of the associated digital employee.
   * 
   * @example
   * ops-bot
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The display name of the mission.
   * 
   * @example
   * Daily inspection task
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies whether the mission is enabled overall.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The mission name. The name can contain lowercase letters, digits, hyphens (-), and underscores (_). It must start with a lowercase letter or a digit and can be up to 64 characters in length.
   * 
   * @example
   * daily-ops-mission
   */
  name?: string;
  /**
   * @remarks
   * The notification policy configuration for the mission, including the event routing region, workspace, and human-in-the-loop (HIL) notification channels.
   */
  notificationPolicy?: ListMissionsResponseBodyMissionsNotificationPolicy;
  /**
   * @remarks
   * The time when the mission was last updated. The time is in the ISO 8601 UTC format (YYYY-MM-DDTHH:mm:ssZ).
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-06-01T08:00:00Z
   */
  updateTime?: string;
  /**
   * @remarks
   * The custom variables at the mission level. The variables are key-value pairs in a JSON object, where the values are strings.
   * 
   * @example
   * {"workspace":"default-workspace","region":"cn-hangzhou"}
   */
  variables?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      cloudProduct: 'cloudProduct',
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
      cloudProduct: 'string',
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
   * The actual maximum number of records returned per page for this query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The list of mission summaries.
   */
  missions?: ListMissionsResponseBodyMissions[];
  /**
   * @remarks
   * The pagination cursor token for the next page. This field is empty if no more results are available.
   * 
   * @example
   * eyJpZCI6MTAwfQ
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
   * The total number of missions that meet the filter criteria.
   * 
   * @example
   * 12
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

