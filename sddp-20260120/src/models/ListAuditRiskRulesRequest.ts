// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAuditRiskRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The alert source to filter by. Valid values: `DSC` (audit alerts) and `DSC_SLOW_SQL` (slow query logs).
   * 
   * @example
   * DSC
   */
  alarmSource?: string;
  /**
   * @remarks
   * The number of the page to return. Pages start from `1`. Default value: `1`.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The end time for filtering by handling time. The value is a UNIX timestamp in milliseconds. Only records with a handling time less than this value are matched.
   * 
   * @example
   * 1794441600000
   */
  handleEndTime?: number;
  /**
   * @remarks
   * The start time for filtering by handling time. The value is a UNIX timestamp in milliseconds. Only records with a handling time greater than or equal to this value are matched.
   * 
   * @example
   * 1794355200000
   */
  handleStartTime?: number;
  /**
   * @remarks
   * The risk handling status to filter by. Valid values: `UNPROCESSED` (unhandled), `PROCESSING` (processing), `PROCESSED` (handled), `PART_PROCESSED` (partially handled), and `FAIL_PROCESSED` (handling failed).
   * 
   * @example
   * PROCESSED
   */
  handleStatus?: string;
  /**
   * @remarks
   * The ID of the asset instance to filter by.
   * 
   * @example
   * rm-2ze1abcdefgh****
   */
  instanceId?: string;
  /**
   * @remarks
   * The number of rule records to return on each page. Default value: `10`. Maximum value: `50`.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The code of the cloud service to filter by. Valid values: `ODPS`, `OSS`, `ADS`, `OTS`, `RDS`, `SelfDB`, `DRDS`, `POLARDB`, `GPDB`, `OB`, `MongoDB`, `PPAS`, `DataHub`, `CDP`, `DbAudit`, `DataWorks`, `Redis`, `Dataphin`, `PolarDBX2`, `SLS`, `CPFS`, `Lindorm`, `AiAgent`, and `NAS`.
   * 
   * @example
   * ODPS
   */
  productCode?: string;
  /**
   * @remarks
   * The ID of the rule category to filter by.
   * 
   * @example
   * 9
   */
  ruleCategoryId?: number;
  /**
   * @remarks
   * The IDs of the rule categories to filter by. Separate multiple IDs with commas (`,`). Example: `14,9`.
   * 
   * @example
   * 14,9
   */
  ruleCategoryIds?: string;
  /**
   * @remarks
   * The ID of the audit risk rule to query.
   * 
   * @example
   * 10001
   */
  ruleId?: number;
  /**
   * @remarks
   * The name of the audit risk rule to filter by. Fuzzy search is supported.
   * 
   * @example
   * Abnormal operation
   */
  ruleName?: string;
  /**
   * @remarks
   * The code of the risk level to filter by. Valid values: `1` (low risk), `2` (medium risk), and `3` (high risk).
   * 
   * @example
   * 3
   */
  warnLevel?: number;
  /**
   * @remarks
   * The English name of the risk level to filter by. Valid values: `Low` (low risk), `Middle` (medium risk), and `High` (high risk).
   * 
   * @example
   * High
   */
  warnLevelName?: string;
  static names(): { [key: string]: string } {
    return {
      alarmSource: 'AlarmSource',
      currentPage: 'CurrentPage',
      handleEndTime: 'HandleEndTime',
      handleStartTime: 'HandleStartTime',
      handleStatus: 'HandleStatus',
      instanceId: 'InstanceId',
      pageSize: 'PageSize',
      productCode: 'ProductCode',
      ruleCategoryId: 'RuleCategoryId',
      ruleCategoryIds: 'RuleCategoryIds',
      ruleId: 'RuleId',
      ruleName: 'RuleName',
      warnLevel: 'WarnLevel',
      warnLevelName: 'WarnLevelName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alarmSource: 'string',
      currentPage: 'number',
      handleEndTime: 'number',
      handleStartTime: 'number',
      handleStatus: 'string',
      instanceId: 'string',
      pageSize: 'number',
      productCode: 'string',
      ruleCategoryId: 'number',
      ruleCategoryIds: 'string',
      ruleId: 'number',
      ruleName: 'string',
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

