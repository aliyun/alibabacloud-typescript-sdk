// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAuditRiskRulesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The number of unhandled alerts in the risk record.
   * 
   * @example
   * 0
   */
  alarmCount?: number;
  /**
   * @remarks
   * The source of the alert. Valid values: `DSC` (audit alerts) and `DSC_SLOW_SQL` (slow query logs).
   * 
   * @example
   * DSC
   */
  alarmSource?: string;
  /**
   * @remarks
   * The alert frequency calculated over a 24-hour period, expressed as the number of alerts per day, such as `1 alert/day`.
   * 
   * @example
   * 1 alert/day
   */
  alertFrequency?: string;
  /**
   * @remarks
   * The number of client IP addresses involved in unhandled alerts. The IP addresses are deduplicated by client IP address (`ClientIp`).
   * 
   * @example
   * 0
   */
  clientIpCount?: number;
  /**
   * @remarks
   * The time when the first alert was triggered for the risk record. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1792482468000
   */
  firstAlarmTime?: number;
  /**
   * @remarks
   * The time when the risk handling status was marked. The value is a UNIX timestamp in milliseconds. If the risk is unhandled, `0` is returned.
   * 
   * @example
   * 1794382155179
   */
  handleMarkTime?: number;
  /**
   * @remarks
   * The risk handling status. Valid values: `UNPROCESSED` (unhandled), `PROCESSING` (processing), `PROCESSED` (handled), `PART_PROCESSED` (partially handled), and `FAIL_PROCESSED` (handling failed).
   * 
   * @example
   * PROCESSED
   */
  handleStatus?: string;
  /**
   * @remarks
   * The number of asset instances involved in unhandled alerts. The instances are deduplicated.
   * 
   * @example
   * 0
   */
  instanceCount?: number;
  /**
   * @remarks
   * The time when the last alert was triggered for the risk record. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1794363206000
   */
  lastAlarmTime?: number;
  /**
   * @remarks
   * The IDs of the sensitive data detection models associated with the rule. Multiple IDs are separated by commas (`,`).
   * 
   * @example
   * 2535,2591
   */
  modelId?: string;
  /**
   * @remarks
   * The names of the sensitive data detection models associated with the rule. Multiple names are separated by commas (`,`).
   * 
   * @example
   * Mobile phone number (Chinese mainland), ID card number (Chinese mainland)
   */
  modelName?: string;
  /**
   * @remarks
   * The code of the cloud service associated with the risk record. Valid values: `ODPS`, `OSS`, `ADS`, `OTS`, `RDS`, `SelfDB`, `DRDS`, `POLARDB`, `GPDB`, `OB`, `MongoDB`, `PPAS`, `DataHub`, `CDP`, `DbAudit`, `DataWorks`, `Redis`, `Dataphin`, `PolarDBX2`, `SLS`, `CPFS`, `Lindorm`, `AiAgent`, and `NAS`.
   * 
   * @example
   * ODPS
   */
  productCode?: string;
  /**
   * @remarks
   * The ID of the risk handling record. This parameter is empty if the risk is unhandled.
   * 
   * @example
   * 10092
   */
  riskHandleId?: number;
  /**
   * @remarks
   * The ID of the risk record.
   * 
   * @example
   * 10000123456
   */
  riskId?: number;
  /**
   * @remarks
   * The ID of the category to which the rule belongs.
   * 
   * @example
   * 2
   */
  ruleCategoryId?: number;
  /**
   * @remarks
   * The name of the category to which the rule belongs.
   * 
   * @example
   * SQL injection bypass attempt
   */
  ruleCategoryName?: string;
  /**
   * @remarks
   * The ID of the audit risk rule.
   * 
   * @example
   * 10001
   */
  ruleId?: number;
  /**
   * @remarks
   * The name of the audit risk rule.
   * 
   * @example
   * Abnormal database operation audit
   */
  ruleName?: string;
  /**
   * @remarks
   * Specifies whether AI-based analysis is supported. Valid values: `true` (supported) and `false` (not supported).
   */
  supportAi?: boolean;
  /**
   * @remarks
   * The total number of historical alerts for the risk record.
   * 
   * @example
   * 11
   */
  totalAlarmCount?: number;
  /**
   * @remarks
   * The total number of client IP addresses involved in historical alerts. The IP addresses are deduplicated by client IP address (`ClientIp`).
   * 
   * @example
   * 7
   */
  totalClientIpCount?: number;
  /**
   * @remarks
   * The total number of asset instances involved in historical alerts. The instances are deduplicated.
   * 
   * @example
   * 3
   */
  totalInstanceCount?: number;
  /**
   * @remarks
   * The total number of accounts involved in historical alerts. The accounts are deduplicated by username (`userName`).
   * 
   * @example
   * 1
   */
  totalUserNameCount?: number;
  /**
   * @remarks
   * The number of accounts involved in unhandled alerts. The accounts are deduplicated by username (`userName`).
   * 
   * @example
   * 0
   */
  userNameCount?: number;
  /**
   * @remarks
   * The code of the risk level. Valid values: `1` (low risk), `2` (medium risk), and `3` (high risk).
   * 
   * @example
   * 3
   */
  warnLevel?: number;
  /**
   * @remarks
   * The name of the risk level. Valid values: `Low risk`, `Medium risk`, and `High risk`.
   * 
   * @example
   * High risk
   */
  warnLevelName?: string;
  static names(): { [key: string]: string } {
    return {
      alarmCount: 'AlarmCount',
      alarmSource: 'AlarmSource',
      alertFrequency: 'AlertFrequency',
      clientIpCount: 'ClientIpCount',
      firstAlarmTime: 'FirstAlarmTime',
      handleMarkTime: 'HandleMarkTime',
      handleStatus: 'HandleStatus',
      instanceCount: 'InstanceCount',
      lastAlarmTime: 'LastAlarmTime',
      modelId: 'ModelId',
      modelName: 'ModelName',
      productCode: 'ProductCode',
      riskHandleId: 'RiskHandleId',
      riskId: 'RiskId',
      ruleCategoryId: 'RuleCategoryId',
      ruleCategoryName: 'RuleCategoryName',
      ruleId: 'RuleId',
      ruleName: 'RuleName',
      supportAi: 'SupportAi',
      totalAlarmCount: 'TotalAlarmCount',
      totalClientIpCount: 'TotalClientIpCount',
      totalInstanceCount: 'TotalInstanceCount',
      totalUserNameCount: 'TotalUserNameCount',
      userNameCount: 'UserNameCount',
      warnLevel: 'WarnLevel',
      warnLevelName: 'WarnLevelName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alarmCount: 'number',
      alarmSource: 'string',
      alertFrequency: 'string',
      clientIpCount: 'number',
      firstAlarmTime: 'number',
      handleMarkTime: 'number',
      handleStatus: 'string',
      instanceCount: 'number',
      lastAlarmTime: 'number',
      modelId: 'string',
      modelName: 'string',
      productCode: 'string',
      riskHandleId: 'number',
      riskId: 'number',
      ruleCategoryId: 'number',
      ruleCategoryName: 'string',
      ruleId: 'number',
      ruleName: 'string',
      supportAi: 'boolean',
      totalAlarmCount: 'number',
      totalClientIpCount: 'number',
      totalInstanceCount: 'number',
      totalUserNameCount: 'number',
      userNameCount: 'number',
      warnLevel: 'number',
      warnLevelName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAuditRiskRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page number of the returned results.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The list of audit risk rule records on the current page.
   */
  items?: ListAuditRiskRulesResponseBodyItems[];
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the API request.
   * 
   * @example
   * B0A9109F-3413-4C7C-8E56-16C3EF8159A2
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of rule records that meet the query conditions.
   * 
   * @example
   * 65
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      items: 'Items',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      items: { 'type': 'array', 'itemType': ListAuditRiskRulesResponseBodyItems },
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

