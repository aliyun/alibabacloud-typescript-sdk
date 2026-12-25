// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ContactForIncidentView } from "./ContactForIncidentView";


export class IncidentTimelineForView extends $dara.Model {
  /**
   * @remarks
   * The type of status change.
   */
  changeType?: string;
  /**
   * @remarks
   * The content of the timeline event.
   */
  content?: any;
  /**
   * @remarks
   * The unique identifier of the incident.
   */
  incidentUuid?: string;
  /**
   * @remarks
   * Information about the operator.
   */
  operator?: ContactForIncidentView;
  /**
   * @remarks
   * The UNIX timestamp when the timeline event occurred.
   */
  time?: number;
  /**
   * @remarks
   * The unique identifier of the timeline record.
   */
  timelineUuid?: string;
  /**
   * @remarks
   * The title of the timeline event.
   */
  title?: string;
  /**
   * @remarks
   * The type of the timeline event.
   */
  type?: string;
  /**
   * @remarks
   * The user ID.
   */
  userId?: string;
  /**
   * @remarks
   * The workspace.
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      changeType: 'changeType',
      content: 'content',
      incidentUuid: 'incidentUuid',
      operator: 'operator',
      time: 'time',
      timelineUuid: 'timelineUuid',
      title: 'title',
      type: 'type',
      userId: 'userId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeType: 'string',
      content: 'any',
      incidentUuid: 'string',
      operator: ContactForIncidentView,
      time: 'number',
      timelineUuid: 'string',
      title: 'string',
      type: 'string',
      userId: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(this.operator && typeof (this.operator as any).validate === 'function') {
      (this.operator as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

