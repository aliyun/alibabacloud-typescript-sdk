// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCallDetailRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The access channel ID. This parameter is used to filter call records of the specified channel.
   * 
   * @example
   * channel-example-001
   */
  accessChannelId?: string;
  /**
   * @remarks
   * The access channel type. This parameter is used to filter call records. Valid values: PSTN, TEST, and TRIAL.
   * 
   * @example
   * TEST
   */
  accessChannelType?: string;
  /**
   * @remarks
   * The callee number. This parameter is used to filter call records. The sample number is synthetic data.
   * 
   * @example
   * 19900000000
   */
  callee?: string;
  /**
   * @remarks
   * The caller number. This parameter is used to filter call records. The sample number is synthetic data.
   * 
   * @example
   * 01000000000
   */
  caller?: string;
  /**
   * @remarks
   * The case ID. This parameter is used to filter call records associated with the case.
   * 
   * @example
   * case-example-001
   */
  caseId?: string;
  /**
   * @remarks
   * The list of disposition codes for filtering. The value is a JSON string array. Valid values: Answered, Unanswered, and Forbidden.
   * 
   * @example
   * ["Answered"]
   */
  dispositionCodes?: string[];
  /**
   * @remarks
   * The list of disposition reasons for filtering. The value is a JSON string array. Valid values for Answered: Normal, SilenceTimeout, TurnsLimitExceeded, Exception, and Transferred. Valid values for Unanswered: Busy, NotExist, PowerOff, OutOfService, NotConnected, NoAnswer, Restricted, and NoRecognized. Valid values for Forbidden: IVR and IVA.
   * 
   * @example
   * ["Transferred"]
   */
  dispositionReasons?: string[];
  /**
   * @remarks
   * Specifies whether to filter call records of the draft version. Valid values:
   * - true: Draft version.
   * - false: Non-draft version.
   * 
   * @example
   * false
   */
  draftVersion?: boolean;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp in milliseconds. If this parameter is not specified, the default value is the current time.
   * 
   * @example
   * 1794826800000
   */
  endTime?: number;
  /**
   * @remarks
   * Specifies whether to include dialogue transcripts in the response. Valid values:
   * - true: Include transcripts.
   * - false: Do not include transcripts.
   * Default value: false.
   * 
   * @example
   * true
   */
  includeTranscripts?: boolean;
  /**
   * @remarks
   * The outbound robot instance ID. This parameter is used to specify the instance to query.
   * 
   * This parameter is required.
   * 
   * @example
   * instance-example-001
   */
  instanceId?: string;
  /**
   * @remarks
   * The label search conditions. The value is a JSON object where the key is the label query field and the value is a string. The key must be 1 to 64 characters in length and can contain only letters, digits, underscores, and Chinese characters. The value can be up to 64 characters in length and cannot be null.
   * 
   * @example
   * {"MatchedValue_Intention":"High"}
   */
  labelSearch?: { [key: string]: string };
  /**
   * @remarks
   * The maximum number of dialogue turns for filtering.
   * 
   * @example
   * 10
   */
  maxTalkTurns?: number;
  /**
   * @remarks
   * The minimum number of dialogue turns for filtering.
   * 
   * @example
   * 1
   */
  minTalkTurns?: number;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The product code. Default value: OUTBOUND_BOT.
   * 
   * @example
   * OUTBOUND_BOT
   */
  productCode?: string;
  /**
   * @remarks
   * The script ID. This parameter is used to filter call records that use the script.
   * 
   * @example
   * script-example-001
   */
  scriptId?: string;
  /**
   * @remarks
   * The list of call session IDs. The value is a JSON string array and can contain up to 100 IDs. If this parameter is not empty, the system queries records by session ID, ignores other call filtering conditions, and does not truncate the results based on PageNumber or PageSize.
   * 
   * @example
   * ["session-example-001"]
   */
  sessionIds?: string[];
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in milliseconds. If this parameter is not specified, the default value is 00:00:00 on the day specified by EndTime.
   * 
   * @example
   * 1794823200000
   */
  startTime?: number;
  /**
   * @remarks
   * The task completion status for filtering. Valid values:
   * - true: Completed.
   * - false: Not completed.
   * 
   * @example
   * true
   */
  taskCompleted?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessChannelId: 'AccessChannelId',
      accessChannelType: 'AccessChannelType',
      callee: 'Callee',
      caller: 'Caller',
      caseId: 'CaseId',
      dispositionCodes: 'DispositionCodes',
      dispositionReasons: 'DispositionReasons',
      draftVersion: 'DraftVersion',
      endTime: 'EndTime',
      includeTranscripts: 'IncludeTranscripts',
      instanceId: 'InstanceId',
      labelSearch: 'LabelSearch',
      maxTalkTurns: 'MaxTalkTurns',
      minTalkTurns: 'MinTalkTurns',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      productCode: 'ProductCode',
      scriptId: 'ScriptId',
      sessionIds: 'SessionIds',
      startTime: 'StartTime',
      taskCompleted: 'TaskCompleted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessChannelId: 'string',
      accessChannelType: 'string',
      callee: 'string',
      caller: 'string',
      caseId: 'string',
      dispositionCodes: { 'type': 'array', 'itemType': 'string' },
      dispositionReasons: { 'type': 'array', 'itemType': 'string' },
      draftVersion: 'boolean',
      endTime: 'number',
      includeTranscripts: 'boolean',
      instanceId: 'string',
      labelSearch: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      maxTalkTurns: 'number',
      minTalkTurns: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      productCode: 'string',
      scriptId: 'string',
      sessionIds: { 'type': 'array', 'itemType': 'string' },
      startTime: 'number',
      taskCompleted: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.dispositionCodes)) {
      $dara.Model.validateArray(this.dispositionCodes);
    }
    if(Array.isArray(this.dispositionReasons)) {
      $dara.Model.validateArray(this.dispositionReasons);
    }
    if(this.labelSearch) {
      $dara.Model.validateMap(this.labelSearch);
    }
    if(Array.isArray(this.sessionIds)) {
      $dara.Model.validateArray(this.sessionIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

