// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReadOutboundTaskCallListShrinkRequest extends $dara.Model {
  /**
   * @example
   * 1735689600000
   */
  callEndTimeBegin?: number;
  /**
   * @example
   * 1767225600000
   */
  callEndTimeEnd?: number;
  /**
   * @example
   * call_123456
   */
  callId?: string;
  /**
   * @example
   * 1735689600000
   */
  callStartTimeBegin?: number;
  /**
   * @example
   * 1767225600000
   */
  callStartTimeEnd?: number;
  /**
   * @example
   * abc123***
   */
  callerUacAccountId?: string;
  /**
   * @example
   * 1
   */
  current?: number;
  /**
   * @example
   * 1ab92c
   */
  currentWorkspaceCode?: string;
  /**
   * @example
   * abc123***
   */
  currentWorkspaceId?: string;
  /**
   * @example
   * 张先生
   */
  customerNameOrPhone?: string;
  /**
   * @example
   * ["1", "2"]
   */
  displayStatusListShrink?: string;
  /**
   * @example
   * ["WITHIN_15_SECONDS", "FROM_1_TO_3_MINUTES"]
   */
  durationRangeListShrink?: string;
  /**
   * @example
   * ["有意向", "高净值"]
   */
  labelTagsShrink?: string;
  /**
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @example
   * 51CC272E-D879-1B23-B98E-FCFB072D362B
   */
  nextToken?: string;
  /**
   * @example
   * 10
   */
  size?: number;
  structuredLabelTagsShrink?: string;
  /**
   * @example
   * 1
   */
  taskId?: string;
  /**
   * @example
   * ["INVALID_NUMBER","USER_REJECTED"]
   */
  unconnectedReasonListShrink?: string;
  /**
   * @example
   * 123456789
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      callEndTimeBegin: 'CallEndTimeBegin',
      callEndTimeEnd: 'CallEndTimeEnd',
      callId: 'CallId',
      callStartTimeBegin: 'CallStartTimeBegin',
      callStartTimeEnd: 'CallStartTimeEnd',
      callerUacAccountId: 'CallerUacAccountId',
      current: 'Current',
      currentWorkspaceCode: 'CurrentWorkspaceCode',
      currentWorkspaceId: 'CurrentWorkspaceId',
      customerNameOrPhone: 'CustomerNameOrPhone',
      displayStatusListShrink: 'DisplayStatusList',
      durationRangeListShrink: 'DurationRangeList',
      labelTagsShrink: 'LabelTags',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      size: 'Size',
      structuredLabelTagsShrink: 'StructuredLabelTags',
      taskId: 'TaskId',
      unconnectedReasonListShrink: 'UnconnectedReasonList',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callEndTimeBegin: 'number',
      callEndTimeEnd: 'number',
      callId: 'string',
      callStartTimeBegin: 'number',
      callStartTimeEnd: 'number',
      callerUacAccountId: 'string',
      current: 'number',
      currentWorkspaceCode: 'string',
      currentWorkspaceId: 'string',
      customerNameOrPhone: 'string',
      displayStatusListShrink: 'string',
      durationRangeListShrink: 'string',
      labelTagsShrink: 'string',
      maxResults: 'number',
      nextToken: 'string',
      size: 'number',
      structuredLabelTagsShrink: 'string',
      taskId: 'string',
      unconnectedReasonListShrink: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

