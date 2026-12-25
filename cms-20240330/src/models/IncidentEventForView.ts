// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CmsEventForView } from "./CmsEventForView";
import { EventResourceForIncidentView } from "./EventResourceForIncidentView";


export class IncidentEventForView extends $dara.Model {
  /**
   * @remarks
   * The UNIX timestamp of the automatic recovery.
   */
  autoRecoverTime?: number;
  /**
   * @remarks
   * The details of the event.
   */
  content?: CmsEventForView;
  /**
   * @remarks
   * The number of times the event was triggered.
   */
  count?: number;
  /**
   * @remarks
   * The dimension information of the event.
   */
  dimension?: { [key: string]: any };
  /**
   * @remarks
   * The information about the associated resource.
   */
  eventResource?: EventResourceForIncidentView;
  /**
   * @remarks
   * The criteria for grouping.
   */
  groupBy?: { [key: string]: any };
  /**
   * @remarks
   * The unique ID of the event.
   */
  incidentEventUuid?: string;
  /**
   * @remarks
   * The unique ID of the incident to which the event belongs.
   */
  incidentUuid?: string;
  /**
   * @remarks
   * The key-value pairs of custom tags.
   */
  labels?: { [key: string]: any };
  /**
   * @remarks
   * The UNIX timestamp of the last occurrence.
   */
  lastTime?: number;
  /**
   * @remarks
   * The UNIX timestamp of the recovery.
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
   */
  severity?: string;
  /**
   * @remarks
   * The statistics on the number of events for each severity level.
   */
  severityCountMap?: { [key: string]: any };
  /**
   * @remarks
   * The current status code of the event.
   */
  state?: number;
  /**
   * @remarks
   * The text index field.
   */
  textIndex?: string;
  /**
   * @remarks
   * The UNIX timestamp when the event occurred.
   */
  time?: number;
  /**
   * @remarks
   * The title of the event.
   */
  title?: string;
  /**
   * @remarks
   * The ID of the user who created or triggered the event.
   */
  userId?: string;
  /**
   * @remarks
   * The name of the workspace.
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

