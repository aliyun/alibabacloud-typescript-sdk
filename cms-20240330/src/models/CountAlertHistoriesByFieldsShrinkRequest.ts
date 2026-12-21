// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CountAlertHistoriesByFieldsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the alert rule used to filter alert history records.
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
   * The keyword in the display name of the alert rule.
   * 
   * @example
   * High CPU load
   */
  displayNameKeyWord?: string;
  /**
   * @remarks
   * The names of the fields used for aggregation. Supported fields:
   * maxLevel, latestLevel, bizSource, status, and workspace.
   */
  fieldListShrink?: string;
  /**
   * @remarks
   * The unique identifier of the alerted object.
   * 
   * @example
   * i-bp1234567890abcdef
   */
  instanceKey?: string;
  /**
   * @remarks
   * The label filter conditions.
   */
  labelFilterShrink?: string;
  /**
   * @remarks
   * The latest alert level of the alert history records.
   * 
   * @example
   * WARNING
   */
  latestLevel?: string;
  /**
   * @remarks
   * The maximum alert level of the alert history records.
   * 
   * @example
   * CRITICAL
   */
  maxLevel?: string;
  /**
   * @remarks
   * The notification filter used to filter the alert rule list. Only rules that contain at least one Notification Recipient specified in notifyTargets are included in the result list.
   */
  notificationFilterShrink?: string;
  /**
   * @remarks
   * Specifies whether to filter alert history records based on the global monitoring scope. Valid values:
   * - true: Counts only alert history records within the global monitoring scope and ignores observeResourceInstanceId.
   * - false: Filters by instance. You must also specify observeResourceInstanceId. When you specify an instance ID, you must explicitly pass this parameter.
   */
  observeResourceGlobalScope?: boolean;
  /**
   * @remarks
   * The IDs of the resource instances used to filter alert history records. Separate multiple IDs with commas (,). When you specify this parameter, you must explicitly specify observeResourceGlobalScope. If observeResourceGlobalScope is set to false, the records are filtered by instance. If observeResourceGlobalScope is set to true, this parameter is ignored.
   * 
   * @example
   * demoapp123@demo
   */
  observeResourceInstanceId?: string;
  /**
   * @remarks
   * The type of the observable resource used to filter alert history records. For example, apm.service indicates the application monitoring service.
   * 
   * @example
   * apm.service
   */
  observeResourceType?: string;
  /**
   * @remarks
   * The start timestamp of the alert start time range, in milliseconds. Example: 1739866071668. If you do not specify this parameter, the default value is 30 days ago.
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
   * The status used to filter alert history records.
   * 
   * @example
   * ALARM
   */
  status?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * test2
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleId: 'alertRuleId',
      bizSource: 'bizSource',
      displayNameKeyWord: 'displayNameKeyWord',
      fieldListShrink: 'fieldList',
      instanceKey: 'instanceKey',
      labelFilterShrink: 'labelFilter',
      latestLevel: 'latestLevel',
      maxLevel: 'maxLevel',
      notificationFilterShrink: 'notificationFilter',
      observeResourceGlobalScope: 'observeResourceGlobalScope',
      observeResourceInstanceId: 'observeResourceInstanceId',
      observeResourceType: 'observeResourceType',
      startTimeFrom: 'startTimeFrom',
      startTimeTo: 'startTimeTo',
      status: 'status',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleId: 'string',
      bizSource: 'string',
      displayNameKeyWord: 'string',
      fieldListShrink: 'string',
      instanceKey: 'string',
      labelFilterShrink: 'string',
      latestLevel: 'string',
      maxLevel: 'string',
      notificationFilterShrink: 'string',
      observeResourceGlobalScope: 'boolean',
      observeResourceInstanceId: 'string',
      observeResourceType: 'string',
      startTimeFrom: 'number',
      startTimeTo: 'number',
      status: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

