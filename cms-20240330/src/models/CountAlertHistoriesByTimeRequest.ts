// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleLabelFilter } from "./AlertRuleLabelFilter";
import { AlertRuleNotificationFilter } from "./AlertRuleNotificationFilter";


export class CountAlertHistoriesByTimeRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the alert rule used to filter the history of a specific rule.
   * 
   * @example
   * rule-abc123
   */
  alertRuleId?: string;
  /**
   * @remarks
   * The business source, such as CI for CloudInsight.
   * 
   * @example
   * ecs
   */
  bizSource?: string;
  /**
   * @remarks
   * The keyword used to filter the display name of the alert rule.
   * 
   * @example
   * Monitoring topic
   */
  displayNameKeyWord?: string;
  /**
   * @remarks
   * The unique identifier of the alert object.
   * 
   * @example
   * i-bp1234567890abcdef
   */
  instanceKey?: string;
  /**
   * @remarks
   * The statistical time interval, in seconds. Default value: 300.
   * 
   * @example
   * 300
   */
  interval?: number;
  /**
   * @remarks
   * The label filter conditions.
   */
  labelFilter?: AlertRuleLabelFilter;
  /**
   * @remarks
   * The latest alert level of the alert records.
   * 
   * @example
   * WARNING
   */
  latestLevel?: string;
  /**
   * @remarks
   * The maximum alert level of the alert records.
   * 
   * @example
   * CRITICAL
   */
  maxLevel?: string;
  /**
   * @remarks
   * The filter used for the alert rule list. Only rules that contain at least one Notification Recipient specified in notifyTargets are included in the result list.
   */
  notificationFilter?: AlertRuleNotificationFilter;
  /**
   * @remarks
   * The filtering method for the monitored resource scope. If you set this parameter to `true`, only alert records in the global monitoring scope are counted, and instance IDs are ignored. If you set this parameter to `false`, alert records are filtered by instance ID. In this case, you must also specify `observeResourceInstanceId`. Alert records triggered by global rules that meet the instance conditions are also counted.
   */
  observeResourceGlobalScope?: boolean;
  /**
   * @remarks
   * The ID of the monitored resource instance used to filter the alert history. Separate multiple IDs with commas (,). The system matches any of the specified instances. When you specify instance IDs, you must explicitly specify `observeResourceGlobalScope`. If `observeResourceGlobalScope` is set to `false`, the system filters by instance. If it is set to `true`, the system ignores the instance IDs.
   * 
   * @example
   * demoapp001@demo
   */
  observeResourceInstanceId?: string;
  /**
   * @remarks
   * The identifier of the monitored resource type used to filter the alert history. For example, `apm.service` indicates the application monitoring service.
   * 
   * @example
   * apm.service
   */
  observeResourceType?: string;
  /**
   * @remarks
   * The start timestamp of the alert start time range, in milliseconds. Example: 1739866071668. If you do not specify this parameter, the default value is the time one hour ago.
   * 
   * @example
   * 1739866071668
   */
  startTimeFrom?: number;
  /**
   * @remarks
   * The end timestamp of the alert start time range, in milliseconds. Example: 1739866071668. If you do not specify this parameter, the default value is the current time.
   * 
   * @example
   * 1739866071668
   */
  startTimeTo?: number;
  /**
   * @remarks
   * The status used to filter the alert history.
   * 
   * @example
   * OK
   */
  status?: string;
  /**
   * @remarks
   * The name of the sub-grouping query field. If you specify this parameter, you can group and count the results by this field.
   * 
   * @example
   * level
   */
  subGroupByField?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleId: 'alertRuleId',
      bizSource: 'bizSource',
      displayNameKeyWord: 'displayNameKeyWord',
      instanceKey: 'instanceKey',
      interval: 'interval',
      labelFilter: 'labelFilter',
      latestLevel: 'latestLevel',
      maxLevel: 'maxLevel',
      notificationFilter: 'notificationFilter',
      observeResourceGlobalScope: 'observeResourceGlobalScope',
      observeResourceInstanceId: 'observeResourceInstanceId',
      observeResourceType: 'observeResourceType',
      startTimeFrom: 'startTimeFrom',
      startTimeTo: 'startTimeTo',
      status: 'status',
      subGroupByField: 'subGroupByField',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleId: 'string',
      bizSource: 'string',
      displayNameKeyWord: 'string',
      instanceKey: 'string',
      interval: 'number',
      labelFilter: AlertRuleLabelFilter,
      latestLevel: 'string',
      maxLevel: 'string',
      notificationFilter: AlertRuleNotificationFilter,
      observeResourceGlobalScope: 'boolean',
      observeResourceInstanceId: 'string',
      observeResourceType: 'string',
      startTimeFrom: 'number',
      startTimeTo: 'number',
      status: 'string',
      subGroupByField: 'string',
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

