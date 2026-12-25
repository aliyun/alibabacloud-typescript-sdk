// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentTimelinesRequest extends $dara.Model {
  /**
   * @remarks
   * Filters the timeline by the change type. Valid values:
   * 
   * - IncidentCreation: Creates an incident.
   * - EventAssociation: Associates an event.
   * - IncidentAcknowledgement: Acknowledges an incident.
   * - IncidentResolution: Resolves an incident.
   * - IncidentEscalation: Escalates an incident.
   * - NotificationSuppression: Suppresses notifications.
   * - IncidentReassignment: Reassigns the handler of an incident.
   * - NoteCreation: Adds a note.
   * - SeverityChange: Changes the severity level.
   * - IncidentReopen: Reopens an incident.
   * - IncidentClosure: Closes an incident.
   * 
   * @example
   * NotificationSuppression
   */
  changeType?: string;
  /**
   * @remarks
   * The end time of the query time range. The time is a UNIX timestamp in milliseconds and is inclusive. If you omit this parameter, the current server time is used. The maximum query time span is 30 days.
   * 
   * @example
   * 1784628693000
   */
  endTime?: number;
  /**
   * @remarks
   * The unique UUID of the incident.
   * 
   * @example
   * incident-uuid-001
   */
  incidentUuid?: string;
  /**
   * @remarks
   * The maximum number of results to return.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. You can omit this parameter when you query the first page. To query the next page, pass the nextToken value from the previous response.
   * 
   * @example
   * dGltZWxpbmUtcGFnZS1leGFtcGxl
   */
  nextToken?: string;
  /**
   * @remarks
   * Filters the timeline by the contact ID of the operator.
   * 
   * @example
   * contact-123
   */
  operator?: string;
  /**
   * @remarks
   * The start time of the query time range. The time is a UNIX timestamp in milliseconds and is inclusive. If you omit this parameter, the start time is 30 days before the end time.
   * 
   * @example
   * 1784625093000
   */
  startTime?: number;
  /**
   * @remarks
   * Filters the timeline by the title of the record. Specify the text included in the title.
   * 
   * @example
   * testLive
   */
  title?: string;
  /**
   * @remarks
   * Filters the timeline by the operation source. A value of sys indicates a system operation, and a value of user indicates a user operation.
   * 
   * @example
   * sys
   */
  type?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * default-cms-xxxx-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      changeType: 'changeType',
      endTime: 'endTime',
      incidentUuid: 'incidentUuid',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      operator: 'operator',
      startTime: 'startTime',
      title: 'title',
      type: 'type',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeType: 'string',
      endTime: 'number',
      incidentUuid: 'string',
      maxResults: 'number',
      nextToken: 'string',
      operator: 'string',
      startTime: 'number',
      title: 'string',
      type: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

