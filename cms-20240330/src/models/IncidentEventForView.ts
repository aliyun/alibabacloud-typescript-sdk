// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CmsEventForView } from "./CmsEventForView";
import { EventResourceForIncidentView } from "./EventResourceForIncidentView";


export class IncidentEventForView extends $dara.Model {
  /**
   * @remarks
   * The automatic recovery timestamp.
   * 
   * @example
   * 1743876600000
   */
  autoRecoverTime?: number;
  /**
   * @remarks
   * The detailed content of the event.
   */
  content?: CmsEventForView;
  /**
   * @remarks
   * The number of times the event was triggered.
   * 
   * @example
   * 3
   */
  count?: number;
  /**
   * @remarks
   * The dimension information of the event.
   * 
   * @example
   * { "env": "prod", "module": "payment" }
   */
  dimension?: { [key: string]: any };
  /**
   * @remarks
   * The associated resource information.
   */
  eventResource?: EventResourceForIncidentView;
  /**
   * @remarks
   * The grouping criteria.
   * 
   * @example
   * { "resourceId": "i-bp123456", "severity": "Critical" }
   */
  groupBy?: { [key: string]: any };
  /**
   * @remarks
   * The unique identifier of the event.
   * 
   * @example
   * "x1y2z3a4-b5c6-d7e8-f9g0-h1i2j3k4l5m6"
   */
  incidentEventUuid?: string;
  /**
   * @remarks
   * The unique identifier of the incident to which the event belongs.
   * 
   * @example
   * "a1b2c3d4-e5f6-7890-1234-567890abcdef"
   */
  incidentUuid?: string;
  /**
   * @remarks
   * The custom label key-value pairs.
   * 
   * @example
   * { "project": "payment-gateway", "owner": "ops-team" }
   */
  labels?: { [key: string]: any };
  /**
   * @remarks
   * The timestamp when the event was last triggered.
   * 
   * @example
   * 1743876000000
   */
  lastTime?: number;
  /**
   * @remarks
   * The recovery timestamp.
   * 
   * @example
   * 1743876600000
   */
  recoverTime?: number;
  /**
   * @remarks
   * The list of search index fields.
   */
  searchIndex?: string[];
  /**
   * @remarks
   * The severity level of the event.
   * 
   * @example
   * "Critical"
   */
  severity?: string;
  /**
   * @remarks
   * The statistics on the number of events at each severity level.
   * 
   * @example
   * { "Critical": 2, "High": 1 }
   */
  severityCountMap?: { [key: string]: any };
  /**
   * @remarks
   * The current status code of the event.
   * 
   * @example
   * 1
   */
  state?: number;
  /**
   * @remarks
   * The text index field.
   * 
   * @example
   * "High CPU utilization of ECS instance"
   */
  textIndex?: string;
  /**
   * @remarks
   * The timestamp when the event occurred.
   * 
   * @example
   * 1743876000000
   */
  time?: number;
  /**
   * @remarks
   * The title of the event.
   * 
   * @example
   * "CPU utilization of ECS instance i-bp123456 exceeds 90%"
   */
  title?: string;
  /**
   * @remarks
   * The ID of the user who created or triggered the event.
   * 
   * @example
   * "user-abc123"
   */
  userId?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * "ws-xyz789"
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      autoRecoverTime: 'autoRecoverTime',
      content: 'content',
      count: 'count',
      dimension: 'dimension',
      eventResource: 'eventResource',
      groupBy: 'groupBy',
      incidentEventUuid: 'incidentEventUuid',
      incidentUuid: 'incidentUuid',
      labels: 'labels',
      lastTime: 'lastTime',
      recoverTime: 'recoverTime',
      searchIndex: 'searchIndex',
      severity: 'severity',
      severityCountMap: 'severityCountMap',
      state: 'state',
      textIndex: 'textIndex',
      time: 'time',
      title: 'title',
      userId: 'userId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRecoverTime: 'number',
      content: CmsEventForView,
      count: 'number',
      dimension: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      eventResource: EventResourceForIncidentView,
      groupBy: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      incidentEventUuid: 'string',
      incidentUuid: 'string',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      lastTime: 'number',
      recoverTime: 'number',
      searchIndex: { 'type': 'array', 'itemType': 'string' },
      severity: 'string',
      severityCountMap: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      state: 'number',
      textIndex: 'string',
      time: 'number',
      title: 'string',
      userId: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(this.content && typeof (this.content as any).validate === 'function') {
      (this.content as any).validate();
    }
    if(this.dimension) {
      $dara.Model.validateMap(this.dimension);
    }
    if(this.eventResource && typeof (this.eventResource as any).validate === 'function') {
      (this.eventResource as any).validate();
    }
    if(this.groupBy) {
      $dara.Model.validateMap(this.groupBy);
    }
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    if(Array.isArray(this.searchIndex)) {
      $dara.Model.validateArray(this.searchIndex);
    }
    if(this.severityCountMap) {
      $dara.Model.validateMap(this.severityCountMap);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

