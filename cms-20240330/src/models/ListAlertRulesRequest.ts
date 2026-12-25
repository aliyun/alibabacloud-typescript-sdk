// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleLabelFilter } from "./AlertRuleLabelFilter";
import { AlertRuleNotificationFilter } from "./AlertRuleNotificationFilter";


export class ListAlertRulesRequest extends $dara.Model {
  /**
   * @example
   * ac36a3f3-25b7-470a-82ba-01278bb6ede0
   */
  alertRuleId?: string;
  /**
   * @example
   * application_insights
   */
  bizSource?: string;
  /**
   * @example
   * CMS_BASIC_DS
   */
  datasourceType?: string;
  /**
   * @example
   * demo
   */
  displayNameKeyWord?: string;
  /**
   * @example
   * true
   */
  enabled?: boolean;
  labelFilter?: AlertRuleLabelFilter;
  /**
   * @example
   * 2
   */
  maxResults?: number;
  /**
   * @example
   * 2-2f28-415d-ac79-73b40694bc71
   */
  nextToken?: string;
  notificationFilter?: AlertRuleNotificationFilter;
  /**
   * @example
   * old-strategy
   */
  notifyStrategyId?: string;
  observeResourceGlobalScope?: boolean;
  /**
   * @example
   * og-61fd2e3d2ef140db
   */
  observeResourceInstanceId?: string;
  /**
   * @example
   * apm.service
   */
  observeResourceType?: string;
  /**
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @example
   * partition-1
   */
  partitionKey?: string;
  /**
   * @example
   * CRITICAL,ERROR
   */
  severityLevels?: string;
  /**
   * @example
   * Alarm
   */
  status?: string;
  /**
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

