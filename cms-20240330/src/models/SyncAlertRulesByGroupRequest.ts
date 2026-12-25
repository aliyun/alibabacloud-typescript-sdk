// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleDataSource } from "./AlertRuleDataSource";
import { AlertRuleCondition } from "./AlertRuleCondition";
import { AlertRuleQuery } from "./AlertRuleQuery";
import { AlertRuleSend } from "./AlertRuleSend";


export class SyncAlertRulesByGroupRequestRules extends $dara.Model {
  /**
   * @remarks
   * The annotations of the rule. The key is the annotation key, and the value is the annotation value.
   * 
   * @example
   * {"description":"CPU usage remains high"}
   */
  annotations?: { [key: string]: string };
  /**
   * @remarks
   * The alert trigger condition for the rule.
   */
  condition?: AlertRuleCondition;
  /**
   * @remarks
   * The datasource config for the rule. If no specific data source is configured for the rule, the shared data source provided in the request body is used.
   */
  datasource?: AlertRuleDataSource;
  /**
   * @remarks
   * The display name of the alert rule. This name is used to match existing rules in the same group during synchronization.
   * 
   * This parameter is required.
   * 
   * @example
   * cpu-usage-high
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies whether to enable the alert rule. A value of `true` indicates that the rule is enabled. A value of `false` indicates that the rule is disabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The alert check interval. Unit: seconds.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The labels of the rule. The key is the label key, and the value is the label value. You can use labels to filter the rule list when you query rules.
   * 
   * @example
   * {"env":"prod"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The severity level of the alert. Common values include `CRITICAL`, `ERROR`, `WARNING`, and `INFO`.
   * 
   * @example
   * WARNING
   */
  level?: string;
  /**
   * @remarks
   * The alert message that is sent when the alert rule is triggered.
   * 
   * @example
   * CPU usage remains high
   */
  message?: string;
  /**
   * @remarks
   * The query configuration for the rule. This configuration is used to obtain the data required to determine whether to trigger the alert.
   * 
   * This parameter is required.
   */
  query?: AlertRuleQuery;
  /**
   * @remarks
   * The alert notification configuration for the rule.
   */
  send?: AlertRuleSend;
  static names(): { [key: string]: string } {
    return {
      annotations: 'annotations',
      condition: 'condition',
      datasource: 'datasource',
      displayName: 'displayName',
      enabled: 'enabled',
      interval: 'interval',
      labels: 'labels',
      level: 'level',
      message: 'message',
      query: 'query',
      send: 'send',
    };
  }

  static types(): { [key: string]: any } {
    return {
      annotations: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      condition: AlertRuleCondition,
      datasource: AlertRuleDataSource,
      displayName: 'string',
      enabled: 'boolean',
      interval: 'number',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      level: 'string',
      message: 'string',
      query: AlertRuleQuery,
      send: AlertRuleSend,
    };
  }

  validate() {
    if(this.annotations) {
      $dara.Model.validateMap(this.annotations);
    }
    if(this.condition && typeof (this.condition as any).validate === 'function') {
      (this.condition as any).validate();
    }
    if(this.datasource && typeof (this.datasource as any).validate === 'function') {
      (this.datasource as any).validate();
    }
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    if(this.query && typeof (this.query as any).validate === 'function') {
      (this.query as any).validate();
    }
    if(this.send && typeof (this.send as any).validate === 'function') {
      (this.send as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SyncAlertRulesByGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The business source (monitoring type), which serves as the identifier for the business source of the rule. This value is consistent with the app code in CloudMonitor 2.0. If you do not specify this parameter, the system attempts to obtain the value from labels._cms_app_name.
   * 
   * @example
   * managed_service_for_prometheus
   */
  bizSource?: string;
  /**
   * @remarks
   * The shared datasource config for the rules. Rules in the list often share the same data source. In this case, you can specify the datasource config in the top-level datasource field instead of specifying it in individual rules. This parameter is of the object type. For more information about each field, see the descriptions of the datasource.* fields.
   */
  datasource?: AlertRuleDataSource;
  /**
   * @remarks
   * The group to which the rules belong. A group is the minimum unit for batch rule synchronization. Within the same group under the same user ID, the display name of an alert rule must be unique. The API uses the combination of the user ID, group, and rule display name to determine whether each rule provided in the rules parameter should be created, updated, or deleted.
   * 
   * This parameter is required.
   * 
   * @example
   * demo-cpu
   */
  group?: string;
  /**
   * @remarks
   * The list of alert rule objects for the batch synchronization operation. These alert rules must belong to the same group. The API compares all existing rules in the group with the rules provided in the list to ensure that the rule configurations in the group under the user ID are synchronized with the provided rules after the API call:
   * - Create: If a rule exists in the provided list but not in the database, the rule is created.
   * - Update: If a rule exists in both the provided list and the database, the rule is updated.
   * - Delete: If a rule does not exist in the provided list but exists in the database, the rule is deleted.
   * The preceding operations use the combination of the user ID, group, and rule display name as the unique identifier of the rule.
   * The rules parameter is a list of objects. For more information about the detailed attributes of the rule objects, see the descriptions of the rule.* fields.
   * A single group can contain up to 50 rules.
   */
  rules?: SyncAlertRulesByGroupRequestRules[];
  /**
   * @remarks
   * The ID of the workspace to which the rules belong. If you do not specify this parameter, the default workspace is used. The default workspace is named in the format of default-cms-userId-regionId.
   * 
   * @example
   * default-cms-1234567890123456-ap-southeast-1
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      bizSource: 'bizSource',
      datasource: 'datasource',
      group: 'group',
      rules: 'rules',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizSource: 'string',
      datasource: AlertRuleDataSource,
      group: 'string',
      rules: { 'type': 'array', 'itemType': SyncAlertRulesByGroupRequestRules },
      workspace: 'string',
    };
  }

  validate() {
    if(this.datasource && typeof (this.datasource as any).validate === 'function') {
      (this.datasource as any).validate();
    }
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

