// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentTimelinesRequest extends $dara.Model {
  /**
   * @remarks
   * Filters the incident timeline records by change type. Valid values:
   * 
   * - IncidentCreation: incident creation
   * - EventAssociation: event association
   * - IncidentAcknowledgement: incident acknowledgement
   * - IncidentResolution: incident resolution
   * - IncidentEscalation: incident escalation
   * - NotificationSuppression: notification suppression
   * - IncidentReassignment: incident reassignment
   * - NoteCreation: note creation
   * - SeverityChange: severity change
   * - IncidentReopen: incident reopening
   * - IncidentClosure: incident closure
   * 
   * @example
   * NotificationSuppression
   */
  changeType?: string;
  /**
   * @remarks
   * The end time of the query time range. Use a millisecond-level UNIX timestamp. The end time is inclusive. If this parameter is omitted, the current server time is used. The maximum query time span is 30 days.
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
   * The pagination token. This parameter is optional when you query the first page. To query the next page, pass the nextToken value from the previous response.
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
   * The start time of the query time range. Use a millisecond-level UNIX timestamp. The start time is inclusive. If this parameter is omitted, the time 30 days before the end time is used.
   * 
   * @example
   * 1784625093000
   */
  startTime?: number;
  /**
   * @remarks
   * Filters the timeline records by title. Specify the text contained in the title.
   * 
   * @example
   * testLive
   */
  title?: string;
  /**
   * @remarks
   * Filters the incident timeline by operation source. sys indicates system operations, and user indicates user operations.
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

