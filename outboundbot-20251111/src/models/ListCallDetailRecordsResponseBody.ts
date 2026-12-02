// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCallDetailRecordsResponseBodyDataListLabels extends $dara.Model {
  /**
   * @remarks
   * The set of predefined candidate values for the label.
   * 
   * @example
   * ["High","Low"]
   */
  candidateValues?: string[];
  /**
   * @remarks
   * Indicates whether the label was collected. Valid values:
   * - true: Collected.
   * - false: Not collected.
   * 
   * @example
   * true
   */
  collected?: boolean;
  /**
   * @remarks
   * The description of the label, which explains the meaning of the label.
   * 
   * @example
   * The customer\"s intention level towards the sample service
   */
  description?: string;
  /**
   * @remarks
   * The label value matched in the dialogue.
   * 
   * @example
   * High
   */
  matchedValue?: string;
  /**
   * @remarks
   * The name of the label.
   * 
   * @example
   * Intention
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the label is a system label. Valid values:
   * - true: System label.
   * - false: Non-system label.
   * 
   * @example
   * false
   */
  system?: boolean;
  static names(): { [key: string]: string } {
    return {
      candidateValues: 'CandidateValues',
      collected: 'Collected',
      description: 'Description',
      matchedValue: 'MatchedValue',
      name: 'Name',
      system: 'System',
    };
  }

  static types(): { [key: string]: any } {
    return {
      candidateValues: { 'type': 'array', 'itemType': 'string' },
      collected: 'boolean',
      description: 'string',
      matchedValue: 'string',
      name: 'string',
      system: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.candidateValues)) {
      $dara.Model.validateArray(this.candidateValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCallDetailRecordsResponseBodyDataListSystemCallVariables extends $dara.Model {
  /**
   * @remarks
   * The call type. Valid values:
   * - OUTBOUND: Outbound call.
   * - INBOUND: Inbound call.
   * 
   * @example
   * OUTBOUND
   */
  callType?: string;
  static names(): { [key: string]: string } {
    return {
      callType: 'CallType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCallDetailRecordsResponseBodyDataListTranscripts extends $dara.Model {
  /**
   * @remarks
   * The bot response text. This field is valid only when Role is ASSISTANT.
   * 
   * @example
   * Hello, this is a follow-up call for the sample service
   */
  answer?: string;
  /**
   * @remarks
   * The start time of the sentence. It is a UNIX timestamp in milliseconds, not a relative offset from the recording. The value may be 0.
   * 
   * @example
   * 1794823510000
   */
  beginTime?: number;
  /**
   * @remarks
   * The end time of the sentence. It is a UNIX timestamp in milliseconds, not a relative offset from the recording. The value may be 0.
   * 
   * @example
   * 1794823514000
   */
  endTime?: number;
  /**
   * @remarks
   * The event time of the transcript record. It is a UNIX timestamp in milliseconds. The value may be 0.
   * 
   * @example
   * 1794823515000
   */
  eventTime?: number;
  /**
   * @remarks
   * Indicates whether the dialogue was interrupted. Valid values:
   * - true: Interrupted.
   * - false: Not interrupted.
   * 
   * @example
   * false
   */
  interrupted?: boolean;
  /**
   * @remarks
   * The dialogue role. Valid values: USER (user) and ASSISTANT (robot).
   * 
   * @example
   * ASSISTANT
   */
  role?: string;
  /**
   * @remarks
   * The ID of the call session. It is used to associate the call with its transcript records.
   * 
   * @example
   * session-example-001
   */
  sessionId?: string;
  /**
   * @remarks
   * The stream ID of the dialogue turn. It is used to identify the corresponding dialogue text stream.
   * 
   * @example
   * stream-example-001
   */
  streamId?: string;
  /**
   * @remarks
   * The text spoken by the user. This parameter is valid only when Role is set to USER.
   * 
   * @example
   * I want to learn about the services
   */
  utterance?: string;
  static names(): { [key: string]: string } {
    return {
      answer: 'Answer',
      beginTime: 'BeginTime',
      endTime: 'EndTime',
      eventTime: 'EventTime',
      interrupted: 'Interrupted',
      role: 'Role',
      sessionId: 'SessionId',
      streamId: 'StreamId',
      utterance: 'Utterance',
    };
  }

  static types(): { [key: string]: any } {
    return {
      answer: 'string',
      beginTime: 'number',
      endTime: 'number',
      eventTime: 'number',
      interrupted: 'boolean',
      role: 'string',
      sessionId: 'string',
      streamId: 'string',
      utterance: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCallDetailRecordsResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The ID of the access channel used for the call.
   * 
   * @example
   * channel-example-001
   */
  accessChannelId?: string;
  /**
   * @remarks
   * The access channel type. Valid values: PSTN (public switched telephone network), TEST (test channel), and TRIAL (trial channel).
   * 
   * @example
   * TEST
   */
  accessChannelType?: string;
  /**
   * @remarks
   * The callee number. The example value is synthetic data.
   * 
   * @example
   * 19900000000
   */
  callee?: string;
  /**
   * @remarks
   * The caller number. The example value is synthetic data.
   * 
   * @example
   * 01000000000
   */
  caller?: string;
  /**
   * @remarks
   * The ID of the case associated with the call.
   * 
   * @example
   * case-example-001
   */
  caseId?: string;
  /**
   * @remarks
   * The call disposition code. Valid values: Answered, Unanswered, and Forbidden.
   * 
   * @example
   * Answered
   */
  dispositionCode?: string;
  /**
   * @remarks
   * The reason for the call disposition, grouped by disposition code. For Answered: Normal (normal end), SilenceTimeout (silence timeout), TurnsLimitExceeded (turn limit exceeded), Exception (exception), and Transferred (transferred). For Unanswered: Busy (busy), NotExist (nonexistent number), PowerOff (powered off), OutOfService (out of service), NotConnected (not connected), NoAnswer (no answer), Restricted (restricted), and NoRecognized (unrecognized). For Forbidden: IVR (IVR interception) and IVA (IVA interception).
   * 
   * @example
   * Transferred
   */
  dispositionReason?: string;
  /**
   * @remarks
   * Indicates whether the draft version is used. Valid values:
   * - true: The draft version is used.
   * - false: The draft version is not used.
   * 
   * @example
   * false
   */
  draftVersion?: boolean;
  /**
   * @remarks
   * The total duration of the call, in milliseconds.
   * 
   * @example
   * 65000
   */
  duration?: number;
  /**
   * @remarks
   * The end time of the call. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1794823565000
   */
  endTime?: number;
  /**
   * @remarks
   * The list of labels for the current call, including label definitions and matching results.
   * 
   * @example
   * [{"Name":"Intention","Description":"The customer\"s intention level towards the sample service","CandidateValues":["High","Low"],"MatchedValue":"High","System":false,"Collected":true}]
   */
  labels?: ListCallDetailRecordsResponseBodyDataListLabels[];
  /**
   * @remarks
   * The party that initiates the hang-up. Valid values: Customer (the customer hangs up) and Assistant (the robot hangs up).
   * 
   * @example
   * Assistant
   */
  releaseInitiator?: string;
  /**
   * @remarks
   * The ID of the call session. It is used to associate the call with its transcript records.
   * 
   * @example
   * session-example-001
   */
  sessionId?: string;
  /**
   * @remarks
   * The start time of the call. It is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1794823500000
   */
  startTime?: number;
  /**
   * @remarks
   * The system call variables.
   */
  systemCallVariables?: ListCallDetailRecordsResponseBodyDataListSystemCallVariables;
  /**
   * @remarks
   * The talk time of the call, in milliseconds.
   * 
   * @example
   * 60000
   */
  talkTime?: number;
  /**
   * @remarks
   * The number of dialogue turns in the call.
   * 
   * @example
   * 1
   */
  talkTurns?: number;
  /**
   * @remarks
   * Indicates whether the task is completed. Valid values:
   * - true: The task is completed.
   * - false: The task is not completed.
   * 
   * @example
   * true
   */
  taskCompleted?: boolean;
  /**
   * @remarks
   * The list of transcript records. This parameter is returned only when IncludeTranscripts is set to true.
   * 
   * @example
   * [{"SessionId":"session-example-001","StreamId":"stream-example-user-001","EventTime":1794823509000,"Role":"USER","Utterance":"I would like to learn about the services.","Answer":"","BeginTime":1794823506000,"EndTime":1794823509000,"Interrupted":false},{"SessionId":"session-example-001","StreamId":"stream-example-001","EventTime":1794823515000,"Role":"ASSISTANT","Utterance":"","Answer":"Hello, this is a follow-up call for the sample service.","BeginTime":1794823510000,"EndTime":1794823514000,"Interrupted":false}]
   */
  transcripts?: ListCallDetailRecordsResponseBodyDataListTranscripts[];
  /**
   * @remarks
   * The transfer target. This parameter must be interpreted in combination with TransferType, corresponding to the agent, skill group, external number, or IVR flow.
   * 
   * @example
   * agent-example-001
   */
  transferTarget?: string;
  /**
   * @remarks
   * The transfer type. Valid values: Agent (human agent), SkillGroup (skill group), External (external number), and Flow (IVR flow).
   * 
   * @example
   * Agent
   */
  transferType?: string;
  static names(): { [key: string]: string } {
    return {
      accessChannelId: 'AccessChannelId',
      accessChannelType: 'AccessChannelType',
      callee: 'Callee',
      caller: 'Caller',
      caseId: 'CaseId',
      dispositionCode: 'DispositionCode',
      dispositionReason: 'DispositionReason',
      draftVersion: 'DraftVersion',
      duration: 'Duration',
      endTime: 'EndTime',
      labels: 'Labels',
      releaseInitiator: 'ReleaseInitiator',
      sessionId: 'SessionId',
      startTime: 'StartTime',
      systemCallVariables: 'SystemCallVariables',
      talkTime: 'TalkTime',
      talkTurns: 'TalkTurns',
      taskCompleted: 'TaskCompleted',
      transcripts: 'Transcripts',
      transferTarget: 'TransferTarget',
      transferType: 'TransferType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessChannelId: 'string',
      accessChannelType: 'string',
      callee: 'string',
      caller: 'string',
      caseId: 'string',
      dispositionCode: 'string',
      dispositionReason: 'string',
      draftVersion: 'boolean',
      duration: 'number',
      endTime: 'number',
      labels: { 'type': 'array', 'itemType': ListCallDetailRecordsResponseBodyDataListLabels },
      releaseInitiator: 'string',
      sessionId: 'string',
      startTime: 'number',
      systemCallVariables: ListCallDetailRecordsResponseBodyDataListSystemCallVariables,
      talkTime: 'number',
      talkTurns: 'number',
      taskCompleted: 'boolean',
      transcripts: { 'type': 'array', 'itemType': ListCallDetailRecordsResponseBodyDataListTranscripts },
      transferTarget: 'string',
      transferType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.labels)) {
      $dara.Model.validateArray(this.labels);
    }
    if(this.systemCallVariables && typeof (this.systemCallVariables as any).validate === 'function') {
      (this.systemCallVariables as any).validate();
    }
    if(Array.isArray(this.transcripts)) {
      $dara.Model.validateArray(this.transcripts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCallDetailRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of call details on the current page.
   * 
   * @example
   * [{"SessionId":"session-example-001","StartTime":1794823500000,"EndTime":1794823565000,"Caller":"01000000000","Callee":"19900000000","DispositionCode":"Answered","DispositionReason":"Transferred","ReleaseInitiator":"Assistant","TransferType":"Agent","TransferTarget":"agent-example-001","TalkTurns":1,"TalkTime":60000,"Duration":65000,"DraftVersion":false,"AccessChannelType":"TEST","AccessChannelId":"channel-example-001","TaskCompleted":true,"CaseId":"case-example-001","Transcripts":[{"SessionId":"session-example-001","StreamId":"stream-example-user-001","EventTime":1794823509000,"Role":"USER","Utterance":"I would like to learn about the services.","Answer":"","BeginTime":1794823506000,"EndTime":1794823509000,"Interrupted":false},{"SessionId":"session-example-001","StreamId":"stream-example-001","EventTime":1794823515000,"Role":"ASSISTANT","Utterance":"","Answer":"Hello, this is a follow-up call for the sample service.","BeginTime":1794823510000,"EndTime":1794823514000,"Interrupted":false}],"Labels":[{"Name":"Intent","Description":"The customer\"s intention level for the sample service","CandidateValues":["High","Low"],"MatchedValue":"High","System":false,"Collected":true}]}]
   */
  list?: ListCallDetailRecordsResponseBodyDataList[];
  /**
   * @remarks
   * The current page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of records returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records that meet the query conditions.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': ListCallDetailRecordsResponseBodyDataList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCallDetailRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. It is used to troubleshoot errors when a call fails. An empty string indicates success.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The paginated call details, including the total number of entries, page number, page size, and call list.
   * 
   * @example
   * {"TotalCount":1,"PageNumber":1,"PageSize":10,"List":[{"SessionId":"session-example-001","StartTime":1794823500000,"EndTime":1794823565000,"Caller":"01000000000","Callee":"19900000000","DispositionCode":"Answered","DispositionReason":"Transferred","ReleaseInitiator":"Assistant","TransferType":"Agent","TransferTarget":"agent-example-001","TalkTurns":1,"TalkTime":60000,"Duration":65000,"DraftVersion":false,"AccessChannelType":"TEST","AccessChannelId":"channel-example-001","TaskCompleted":true,"CaseId":"case-example-001","Transcripts":[{"SessionId":"session-example-001","StreamId":"stream-example-user-001","EventTime":1794823509000,"Role":"USER","Utterance":"I would like to learn about the services.","Answer":"","BeginTime":1794823506000,"EndTime":1794823509000,"Interrupted":false},{"SessionId":"session-example-001","StreamId":"stream-example-001","EventTime":1794823515000,"Role":"ASSISTANT","Utterance":"","Answer":"Hello, this is a follow-up call for the sample service.","BeginTime":1794823510000,"EndTime":1794823514000,"Interrupted":false}],"Labels":[{"Name":"Intent","Description":"The customer\"s intention level for the sample service","CandidateValues":["High","Low"],"MatchedValue":"High","System":false,"Collected":true}]}]}
   */
  data?: ListCallDetailRecordsResponseBodyData;
  /**
   * @remarks
   * The HTTP status code. 200 indicates success.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message. It describes the cause of the error when a call fails. An empty string indicates success.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The list of response pass-through parameters. In error scenarios, this list may contain relevant parameter names. In normal success scenarios, this list is an empty array.
   * 
   * @example
   * []
   */
  params?: string[];
  /**
   * @remarks
   * The unique ID of the request. It is used to locate and trace the call.
   * 
   * @example
   * request-example-001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful. Valid values: true: Successful. false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      params: 'Params',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListCallDetailRecordsResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      params: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    if(Array.isArray(this.params)) {
      $dara.Model.validateArray(this.params);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

