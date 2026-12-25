// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListResponseRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the response message. Valid values:
   * - **zh** (default): Chinese.
   * - **en**: English.
   * 
   * Note: This parameter is required in actual API calls. If it is not provided, the service returns a 400 error "The specified Lang can not be empty.". Explicitly pass the language code.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of data records to return for the current request.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The position from which to start reading. If you leave this parameter empty, the reading starts from the beginning.
   * 
   * @example
   * AAAAASLVeIxed4466E0LVmGkzwS6hJKd9DGVGMDRM6Lu****
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number of the current page.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether to query only saved response rules. When set to true, only existing rules are read without triggering the initialization of preset rules. When set to false, which is the default value, a regular query is performed. If ResponseRuleId is specified, this parameter must be set to true.
   * 
   * @example
   * true
   */
  readOnly?: boolean;
  /**
   * @remarks
   * The region where the data management center for threat analysis is located. You must select the region of the management center based on the region where your assets are located. Valid values:
   * - cn-hangzhou: Assets are located in the Chinese mainland and Hong Kong (China).
   * - ap-southeast-1: Assets are located outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The action type of the automated response rule. Valid values:
   * - doPlaybook: Executes a playbook.
   * - changeEventStatus: Updates the event status.
   * - changeThreatLevel: Updates the threat level of the event.
   * - addEventTag: Adds an event tag.
   * - deleteEventTag: Deletes an event tag.
   * - alertWhitelist: Adds an alert to the whitelist.
   * - changeOwner: Changes the event owner.
   * 
   * @example
   * doPlaybook
   */
  responseActionType?: string;
  /**
   * @remarks
   * Filters response rules by execution mode. EXECUTE indicates formal execution and includes legacy rules that do not have an execution mode configured. WATCH indicates observation only. If this parameter is not specified, response rules are not filtered by execution mode.
   * 
   * @example
   * WATCH
   */
  responseExecutionMode?: string;
  /**
   * @remarks
   * The ID of the automatic response rule to query. The value must be a positive integer. If you specify this parameter, you must also set ReadOnly to true. If this parameter is not specified, a paging query is performed based on other filter conditions.
   * 
   * @example
   * 403235
   */
  responseRuleId?: number;
  /**
   * @remarks
   * The name of the automatic response rule.
   * 
   * @example
   * Send Notification When Generating Urgent Incident
   */
  responseRuleName?: string;
  /**
   * @remarks
   * The status of the automatic response rule. Valid values:
   * - 0: Disabled.
   * - 100: Enabled.
   * 
   * @example
   * 0
   */
  responseRuleStatus?: number;
  /**
   * @remarks
   * The type of the response rule. Valid values:
   * - preset: Preset.
   * - custom: Custom.
   * 
   * @example
   * custom
   */
  responseRuleType?: string;
  /**
   * @remarks
   * The trigger type of the automatic response rule. Valid values:
   * - event: Event occurrence.
   * - event_update: Event update.
   * - alert: Alert occurrence.
   * 
   * @example
   * event
   */
  responseTriggerType?: string;
  /**
   * @remarks
   * The ID of the user whose perspective the administrator switches to.
   * 
   * @example
   * 173326*******
   */
  roleFor?: number;
  /**
   * @remarks
   * The view type. Valid values:
   * - 0: The view of the current Alibaba Cloud account.
   * - 1: The view of all accounts in the enterprise.
   * 
   * @example
   * 1
   */
  roleType?: number;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      readOnly: 'ReadOnly',
      regionId: 'RegionId',
      responseActionType: 'ResponseActionType',
      responseExecutionMode: 'ResponseExecutionMode',
      responseRuleId: 'ResponseRuleId',
      responseRuleName: 'ResponseRuleName',
      responseRuleStatus: 'ResponseRuleStatus',
      responseRuleType: 'ResponseRuleType',
      responseTriggerType: 'ResponseTriggerType',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      readOnly: 'boolean',
      regionId: 'string',
      responseActionType: 'string',
      responseExecutionMode: 'string',
      responseRuleId: 'number',
      responseRuleName: 'string',
      responseRuleStatus: 'number',
      responseRuleType: 'string',
      responseTriggerType: 'string',
      roleFor: 'number',
      roleType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

