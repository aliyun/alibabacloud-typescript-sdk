// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListResponseRuleExecutionLogsRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the query, exclusive. Use a UNIX timestamp in milliseconds. The maximum query time span is 31 days.
   * 
   * This parameter is required.
   * 
   * @example
   * 1767312000000
   */
  endTime?: number;
  /**
   * @remarks
   * The execution mode. If you do not specify this parameter, all modes are queried. Valid values:
   * 
   * - **EXECUTE**: Formal execution.
   * - **WATCH**: Records only the evaluation results without executing actions.
   * 
   * @example
   * EXECUTE
   */
  executionMode?: string;
  /**
   * @remarks
   * The language of the response message. Valid values:
   * 
   * - **zh**: Chinese (default).
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The match result. If you do not specify this parameter, all results are queried. Valid values:
   * 
   * - **MATCHED**: Matched.
   * - **NOT_MATCHED**: Not matched.
   * - **UNKNOWN**: Unknown.
   * - **ERROR**: Evaluation error.
   * 
   * @example
   * NOT_MATCHED
   */
  matchResult?: string;
  /**
   * @remarks
   * A compatibility field. You do not need to specify this parameter. The number of entries per page is specified by PageSize.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * A compatibility field. You do not need to specify this parameter. Use PageNumber to specify the page number.
   * 
   * @example
   * AAAAAUqc****
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number. Valid values: 1 to 100. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 50. Default value: 20.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The region where the data management center is located. Valid values:
   * 
   * - **cn-hangzhou**: Assets in the Chinese mainland and Hong Kong (China).
   * - **ap-southeast-1**: Assets outside China.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the automatic response rule.
   * 
   * This parameter is required.
   * 
   * @example
   * 100001
   */
  responseRuleId?: number;
  /**
   * @remarks
   * The ID of the member accounts specified when an administrator views member data.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  /**
   * @remarks
   * The view type. Valid values:
   * 
   * - **0**: The current Alibaba Cloud account.
   * - **1**: All accounts in the enterprise.
   * 
   * @example
   * 1
   */
  roleType?: number;
  /**
   * @remarks
   * The alert ID or event ID. The maximum length is 256 characters.
   * 
   * @example
   * siem_0123456789abcdef0123456789abcdef
   */
  sourceId?: string;
  /**
   * @remarks
   * The start time of the query, inclusive. Use a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1767225600000
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      executionMode: 'ExecutionMode',
      lang: 'Lang',
      matchResult: 'MatchResult',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      responseRuleId: 'ResponseRuleId',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
      sourceId: 'SourceId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      executionMode: 'string',
      lang: 'string',
      matchResult: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      responseRuleId: 'number',
      roleFor: 'number',
      roleType: 'number',
      sourceId: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

