// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSessionScanTaskShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The technical names of the positions. If an empty array is passed, all positions are included by default.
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
   * The analysis configuration required for custom analysis. This parameter is disabled for semantic optimization.
   * 
   * @example
   * {"scenario":"FEEDBACK","prompt":"Summarize the reasons for user thumbs-down"}
   */
  analysisShrink?: string;
  /**
   * @remarks
   * The analysis type. Valid values: SEMANTIC for semantic optimization and CUSTOM_ANALYSIS for custom analysis.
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
   * Specifies whether to confirm the upgrade of the data extraction criteria for historical scans. Default value: false. This feature is enabled only after confirmation.
   * 
   * @example
   * false
   */
  confirmScopeChange?: boolean;
  /**
   * @remarks
   * The ID of the task definition, which is returned by the create or list task operation. The value is a positive integer in text format.
   * 
   * This parameter is required.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The execution mode. Only manual tasks can be updated. Set the value to MANUAL.
   * 
   * This parameter is required.
   * 
   * @example
   * MANUAL
   */
  executionMode?: string;
  /**
   * @remarks
   * The fixed time window required for manual tasks. The interval between the start time and end time must be greater than zero and no more than 30 days.
   * 
   * This parameter is required.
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
   * The name of the task. The name must be 1 to 30 characters in length after leading and trailing spaces are removed.
   * 
   * This parameter is required.
   * 
   * @example
   * Weekly feedback analysis
   */
  name?: string;
  /**
   * @remarks
   * The identifier value of the proxy user, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or user attribute code. Specify either this parameter or opsUserId. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The identifier value of the proxy user, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or user attribute code. Specify either this parameter or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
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
   * The tenant ID. This is a common parameter. If not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The current version of the task. When updating, pass the version number returned by the most recent query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      agentsShrink: 'agents',
      allPositions: 'allPositions',
      analysisShrink: 'analysis',
      analysisType: 'analysisType',
      appToken: 'appToken',
      confirmScopeChange: 'confirmScopeChange',
      definitionId: 'definitionId',
      executionMode: 'executionMode',
      fixedWindowShrink: 'fixedWindow',
      graphName: 'graphName',
      includeCollaboration: 'includeCollaboration',
      maxRetryCount: 'maxRetryCount',
      name: 'name',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      scopeShrink: 'scope',
      tenantId: 'tenantId',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentsShrink: 'string',
      allPositions: 'boolean',
      analysisShrink: 'string',
      analysisType: 'string',
      appToken: 'string',
      confirmScopeChange: 'boolean',
      definitionId: 'string',
      executionMode: 'string',
      fixedWindowShrink: 'string',
      graphName: 'string',
      includeCollaboration: 'boolean',
      maxRetryCount: 'number',
      name: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      scopeShrink: 'string',
      tenantId: 'string',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

