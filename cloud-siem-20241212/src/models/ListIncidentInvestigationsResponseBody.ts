// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentInvestigationsResponseBodyIncidentInvestigations extends $dara.Model {
  /**
   * @remarks
   * The name of the alert that triggered the current AI investigation.
   * 
   * @example
   * Webshell alert
   */
  incidentInvestigationAlertName?: string;
  /**
   * @remarks
   * The evaluation conclusion provided by AI based on the investigation results.
   * 
   * @example
   * The existing evidence is insufficient to confirm whether the attack chain is complete. Supplement the associated logs for further analysis
   */
  incidentInvestigationConclusion?: string;
  /**
   * @remarks
   * The display ID of the investigation report. You can pass this value as IncidentInvestigationDisplayId to the GetIncidentInvestigation operation to query the report details.
   * 
   * @example
   * 755616bb5d63046c1e4f62ea872a****
   */
  incidentInvestigationDisplayId?: string;
  /**
   * @remarks
   * The end time of the AI investigation. The value is a UNIX timestamp in seconds. If the execution end time is not recorded, the last update time of the investigation record is used. If neither is available, the value is empty.
   * 
   * @example
   * 1786195753
   */
  incidentInvestigationEndTime?: number;
  /**
   * @remarks
   * The unique identifier of the investigation report. You can pass this value as IncidentInvestigationId to the GetIncidentInvestigation operation to query the report details.
   * 
   * @example
   * 951a6a0b-14c7-4332-ace6-bff21c******
   */
  incidentInvestigationId?: string;
  /**
   * @remarks
   * The start time of the AI investigation. The value is a UNIX timestamp in seconds. If the execution start time is not recorded, the creation time of the investigation record is used. If neither is available, the value is empty.
   * 
   * @example
   * 1786195533
   */
  incidentInvestigationStartTime?: number;
  /**
   * @remarks
   * The evaluation category of the investigation report. Valid values: real_attack: real attack. blocked: blocked risk. false_positive: suspected false positive. insufficient_information_to_evaluate: insufficient information to evaluate.
   * 
   * @example
   * insufficient_information_to_evaluate
   */
  incidentInvestigationStatus?: string;
  /**
   * @remarks
   * The summary of the investigation report, which outlines the incident clues and analysis results.
   * 
   * @example
   * A suspicious file was detected, and the existing evidence is insufficient to confirm whether the attack was successful
   */
  incidentInvestigationSummary?: string;
  /**
   * @remarks
   * The unique identifier of the incident to which the investigation record belongs.
   * 
   * @example
   * 85ea4241-798f-4684-a876-65d4f0c3****
   */
  incidentUuid?: string;
  static names(): { [key: string]: string } {
    return {
      incidentInvestigationAlertName: 'IncidentInvestigationAlertName',
      incidentInvestigationConclusion: 'IncidentInvestigationConclusion',
      incidentInvestigationDisplayId: 'IncidentInvestigationDisplayId',
      incidentInvestigationEndTime: 'IncidentInvestigationEndTime',
      incidentInvestigationId: 'IncidentInvestigationId',
      incidentInvestigationStartTime: 'IncidentInvestigationStartTime',
      incidentInvestigationStatus: 'IncidentInvestigationStatus',
      incidentInvestigationSummary: 'IncidentInvestigationSummary',
      incidentUuid: 'IncidentUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      incidentInvestigationAlertName: 'string',
      incidentInvestigationConclusion: 'string',
      incidentInvestigationDisplayId: 'string',
      incidentInvestigationEndTime: 'number',
      incidentInvestigationId: 'string',
      incidentInvestigationStartTime: 'number',
      incidentInvestigationStatus: 'string',
      incidentInvestigationSummary: 'string',
      incidentUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentInvestigationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of AI investigation records for the current incident.
   */
  incidentInvestigations?: ListIncidentInvestigationsResponseBodyIncidentInvestigations[];
  /**
   * @remarks
   * The reserved field for the number of entries per page. The current operation does not paginate based on this field, and the returned value may be empty.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The reserved token for the next page. The current operation does not support pagination based on this token, and the returned value may be empty.
   * 
   * @example
   * AAAAASLVeIxed4466E0LVmGkzwS6hJKd9DGVGMDRM6Lu****
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to troubleshoot issues.
   * 
   * @example
   * 4A15D31E-B38B-5F7F-8DC0-1C74408875AA
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      incidentInvestigations: 'IncidentInvestigations',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      incidentInvestigations: { 'type': 'array', 'itemType': ListIncidentInvestigationsResponseBodyIncidentInvestigations },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.incidentInvestigations)) {
      $dara.Model.validateArray(this.incidentInvestigations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

