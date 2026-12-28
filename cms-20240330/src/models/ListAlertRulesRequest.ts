// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleLabelFilter } from "./AlertRuleLabelFilter";
import { AlertRuleNotificationFilter } from "./AlertRuleNotificationFilter";


export class ListAlertRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The UUID of the alert rule.
   * 
   * @example
   * ac36a3f3-25b7-470a-82ba-01278bb6ede0
   */
  alertRuleId?: string;
  /**
   * @remarks
   * The business source, which indicates the monitoring type.
   * 
   * @example
   * application_insights
   */
  bizSource?: string;
  /**
   * @remarks
   * The data source type used to filter alert rules, such as CMS_BASIC_DS for the CloudMonitor basic monitoring data source or PROMETHEUS_DS for the Prometheus data source.
   * 
   * @example
   * CMS_BASIC_DS
   */
  datasourceType?: string;
  /**
   * @remarks
   * The keyword contained in the display name of the alert rule.
   * 
   * @example
   * demo
   */
  displayNameKeyWord?: string;
  /**
   * @remarks
   * Specifies whether the alert rule is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The labels used to filter alert rules.
   */
  labelFilter?: AlertRuleLabelFilter;
  /**
   * @remarks
   * The maximum number of entries to return.
   * 
   * @example
   * 2
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * 2-2f28-415d-ac79-73b40694bc71
   */
  nextToken?: string;
  /**
   * @remarks
   * The notification recipients used to filter alert rules.
   */
  notificationFilter?: AlertRuleNotificationFilter;
  /**
   * @remarks
   * The ID of the associated notification policy used to filter alert rules. This matches the ID of the first notification policy in the send.notifyStrategies configuration of the alert rule.
   * 
   * @example
   * old-strategy
   */
  notifyStrategyId?: string;
  /**
   * @remarks
   * Specifies whether to filter by the global scope of the monitored resources. A value of true indicates that the alert rule applies to all resources of the specified type in the account and region. A value of false indicates that the alert rule does not apply to all resources. If observeResourceInstanceId is specified, the API queries non-global scopes, and this parameter is overridden to false even if true is passed.
   */
  observeResourceGlobalScope?: boolean;
  /**
   * @remarks
   * The monitored resource instance or observation group ID used to filter alert rules. Only non-global rules are returned, and the resource ID list of the rule must contain this ID. For observation groups synchronized from CloudMonitor 1.0, the original group ID is also matched.
   * 
   * @example
   * og-61fd2e3d2ef140db
   */
  observeResourceInstanceId?: string;
  /**
   * @remarks
   * The monitored resource or entity type associated with the alert rule, used for filtering. Examples include acs.ecs.instance for ECS instances and apm.service for APM services.
   * 
   * @example
   * apm.service
   */
  observeResourceType?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The tenant partition key used to filter alert rules. The partition key is the QwenCloud UID, which is different from the workspace identifier.
   * 
   * @example
   * partition-1
   */
  partitionKey?: string;
  /**
   * @remarks
   * The alert severity levels configured for the rule, used for filtering. Separate multiple levels with commas (,). The values are case-insensitive, and rules matching any specified level are returned. Valid values: CRITICAL, ERROR, WARNING, and INFO. If this parameter is not specified or is left empty, rules are not filtered by severity level. Unrecognized levels return a parameter error.
   * 
   * @example
   * CRITICAL,ERROR
   */
  severityLevels?: string;
  /**
   * @remarks
   * The status used to filter alert rules.
   * 
   * @example
   * Alarm
   */
  status?: string;
  /**
   * @remarks
   * The workspace used to filter alert rules.
   * 
   * @example
   * default-cms-<userId>-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleId: 'alertRuleId',
      bizSource: 'bizSource',
      datasourceType: 'datasourceType',
      displayNameKeyWord: 'displayNameKeyWord',
      enabled: 'enabled',
      labelFilter: 'labelFilter',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      notificationFilter: 'notificationFilter',
      notifyStrategyId: 'notifyStrategyId',
      observeResourceGlobalScope: 'observeResourceGlobalScope',
      observeResourceInstanceId: 'observeResourceInstanceId',
      observeResourceType: 'observeResourceType',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      partitionKey: 'partitionKey',
      severityLevels: 'severityLevels',
      status: 'status',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleId: 'string',
      bizSource: 'string',
      datasourceType: 'string',
      displayNameKeyWord: 'string',
      enabled: 'boolean',
      labelFilter: AlertRuleLabelFilter,
      maxResults: 'number',
      nextToken: 'string',
      notificationFilter: AlertRuleNotificationFilter,
      notifyStrategyId: 'string',
      observeResourceGlobalScope: 'boolean',
      observeResourceInstanceId: 'string',
      observeResourceType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      partitionKey: 'string',
      severityLevels: 'string',
      status: 'string',
      workspace: 'string',
    };
  }

  validate() {
    if(this.labelFilter && typeof (this.labelFilter as any).validate === 'function') {
      (this.labelFilter as any).validate();
    }
    if(this.notificationFilter && typeof (this.notificationFilter as any).validate === 'function') {
      (this.notificationFilter as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

