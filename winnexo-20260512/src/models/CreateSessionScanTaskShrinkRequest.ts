// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSessionScanTaskShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The technical names of the positions. An empty array indicates no restrictions on positions.
   * 
   * @example
   * ["sales"]
   */
  agentsShrink?: string;
  /**
   * @remarks
   * Specifies whether to select all positions. Default value: true when no positions are specified.
   * 
   * @example
   * true
   */
  allPositions?: boolean;
  /**
   * @remarks
   * The analysis configuration. Required for custom analysis. Disabled for semantic optimization.
   * 
   * @example
   * {"scenario":"FEEDBACK","prompt":"Summarize the reasons for user thumbs-down"}
   */
  analysisShrink?: string;
  /**
   * @remarks
   * The analysis type. Valid values:
   * - SEMANTIC: Semantic optimization.
   * - CUSTOM_ANALYSIS: Custom analysis.
   * 
   * This parameter is required.
   * 
   * @example
   * CUSTOM_ANALYSIS
   */
  analysisType?: string;
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the task is executed as the user identified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The execution mode. Valid values:
   * - MANUAL: Manual.
   * - SCHEDULED: Scheduled.
   * 
   * This parameter is required.
   * 
   * @example
   * MANUAL
   */
  executionMode?: string;
  /**
   * @remarks
   * The fixed time window. Required for manual tasks. The interval between the start and end time must be greater than zero and no more than 30 days.
   * 
   * @example
   * {"start":"2026-12-12T00:00:00Z","end":"2026-12-13T00:00:00Z"}
   */
  fixedWindowShrink?: string;
  /**
   * @remarks
   * The technical name of the graph associated with the analysis.
   * 
   * @example
   * sales
   */
  graphName?: string;
  /**
   * @remarks
   * Specifies whether to include collaboration groups. Default value: true when no positions are specified.
   * 
   * @example
   * true
   */
  includeCollaboration?: boolean;
  /**
   * @remarks
   * The number of additional retries after an execution failure. Valid values: 1 to 5. Default value: 1.
   * 
   * @example
   * 1
   */
  maxRetryCount?: number;
  /**
   * @remarks
   * The task name. The name must be 1 to 30 characters in length after leading and trailing spaces are removed.
   * 
   * This parameter is required.
   * 
   * @example
   * Weekly feedback analysis
   */
  name?: string;
  /**
   * @remarks
   * The proxy user identifier that corresponds to the identifier configured in the application credential, such as winnexo_uid, source_uid, or a user attribute code. Specify either this parameter or opsUserId. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier that corresponds to the identifier configured in the application credential, such as winnexo_uid, source_uid, or a user attribute code. Specify either this parameter or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The idempotency key for the same submission. Must be 1 to 128 characters in length. Use the original value for retries and a new value for new operations.
   * 
   * This parameter is required.
   * 
   * @example
   * b67af4b4-23e9-4384-8bb1-1199fd2b67c4
   */
  requestKey?: string;
  /**
   * @remarks
   * The scheduling plan required for scheduled nodes. Scheduling is based on UTC+8.
   * 
   * @example
   * {"frequency":"WEEKLY","weekday":1,"runTime":"09:00","lookbackDays":7}
   */
  scheduleShrink?: string;
  /**
   * @remarks
   * The session scope. The union of personal and workspace scopes. At least one scope must be enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * {"personal":{"enabled":true,"feedbackUsers":[{"channel":"PC","userId":"123"}]}}
   */
  scopeShrink?: string;
  /**
   * @remarks
   * Specifies whether to submit the task for immediate first execution after creation. Default value: false. Can only be enabled for manual tasks.
   * 
   * @example
   * false
   */
  startImmediately?: boolean;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. If not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      agentsShrink: 'agents',
      allPositions: 'allPositions',
      analysisShrink: 'analysis',
      analysisType: 'analysisType',
      appToken: 'appToken',
      executionMode: 'executionMode',
      fixedWindowShrink: 'fixedWindow',
      graphName: 'graphName',
      includeCollaboration: 'includeCollaboration',
      maxRetryCount: 'maxRetryCount',
      name: 'name',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      requestKey: 'requestKey',
      scheduleShrink: 'schedule',
      scopeShrink: 'scope',
      startImmediately: 'startImmediately',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentsShrink: 'string',
      allPositions: 'boolean',
      analysisShrink: 'string',
      analysisType: 'string',
      appToken: 'string',
      executionMode: 'string',
      fixedWindowShrink: 'string',
      graphName: 'string',
      includeCollaboration: 'boolean',
      maxRetryCount: 'number',
      name: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      requestKey: 'string',
      scheduleShrink: 'string',
      scopeShrink: 'string',
      startImmediately: 'boolean',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

