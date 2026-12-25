// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListResponseRulesResponseBodyResponseRules extends $dara.Model {
  /**
   * @remarks
   * The SHA-256 digest of the current version of the response rule, represented as a 64-character hexadecimal string. This value can be used to determine whether the rule configuration or status has changed.
   * 
   * @example
   * f47ac10b58cc4372a5670e02b2c3d479d953f519dda84eddb5724607520171a3
   */
  contentHash?: string;
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1769843323000
   */
  createTime?: number;
  /**
   * @remarks
   * The configuration of the action executed by the automated response rule. For changeOwner, the owner is the numeric user ID of the RAM user. For addEventTag and deleteEventTag, the eventTag is a JSON array string.
   * 
   * @example
   * [{"actionType":"doPlaybook","playbookName":"block waf IP","playbookUuid":"system_aliyun_waf_whole_process_book","disposeParam":{"period":"7d"}}]
   */
  responseActionConfig?: string;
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
   * The trigger condition configuration of the rule.
   * 
   * @example
   * [{"left":{"value":"threat_level"},"operator":"equals","right":{"value":"suspicious"}}]
   */
  responseExecutionCondition?: string;
  /**
   * @remarks
   * The execution mode of the response rule. EXECUTE indicates formal execution, and configured actions are executed when a match occurs. WATCH indicates observation only, where match results are recorded but no actions are executed. Legacy rules without a configured execution mode return EXECUTE.
   * 
   * @example
   * WATCH
   */
  responseExecutionMode?: string;
  /**
   * @remarks
   * The ID of the automatic response rule.
   * 
   * @example
   * 403235
   */
  responseRuleId?: string;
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
   * The execution priority of the automatic response rule.
   * 
   * @example
   * 1
   */
  responseRulePriority?: number;
  /**
   * @remarks
   * The remarks of the response rule.
   * 
   * @example
   * Send a notification when Security Center detects high-risk or critical malicious process (cloud antivirus) alerts. Only notify, do not take action
   */
  responseRuleRemark?: string;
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
   * The update time. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1769843323000
   */
  updateTime?: number;
  static names(): { [key: string]: string } {
    return {
      contentHash: 'ContentHash',
      createTime: 'CreateTime',
      responseActionConfig: 'ResponseActionConfig',
      responseActionType: 'ResponseActionType',
      responseExecutionCondition: 'ResponseExecutionCondition',
      responseExecutionMode: 'ResponseExecutionMode',
      responseRuleId: 'ResponseRuleId',
      responseRuleName: 'ResponseRuleName',
      responseRulePriority: 'ResponseRulePriority',
      responseRuleRemark: 'ResponseRuleRemark',
      responseRuleStatus: 'ResponseRuleStatus',
      responseRuleType: 'ResponseRuleType',
      responseTriggerType: 'ResponseTriggerType',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentHash: 'string',
      createTime: 'number',
      responseActionConfig: 'string',
      responseActionType: 'string',
      responseExecutionCondition: 'string',
      responseExecutionMode: 'string',
      responseRuleId: 'string',
      responseRuleName: 'string',
      responseRulePriority: 'number',
      responseRuleRemark: 'string',
      responseRuleStatus: 'number',
      responseRuleType: 'string',
      responseTriggerType: 'string',
      updateTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResponseRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of records returned for the current request.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The position to which the current call has read. An empty value indicates that all data has been read.
   * 
   * This parameter is required.
   * 
   * @example
   * AAAAASLVeIxed4466E0LVmGkzwS6hJKd9DGVGMDRM6Lu****
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number of the current page.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9AAA9ED9-78F4-5021-86DC-D51C7511****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of automatic response rules.
   */
  responseRules?: ListResponseRulesResponseBodyResponseRules[];
  /**
   * @remarks
   * The total number of data records that meet the request conditions. This parameter is optional and is not returned by default.
   * 
   * @example
   * 57
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      responseRules: 'ResponseRules',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      responseRules: { 'type': 'array', 'itemType': ListResponseRulesResponseBodyResponseRules },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.responseRules)) {
      $dara.Model.validateArray(this.responseRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

