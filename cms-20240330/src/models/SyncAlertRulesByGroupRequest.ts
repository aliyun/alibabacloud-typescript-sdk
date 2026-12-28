// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleDataSource } from "./AlertRuleDataSource";
import { AlertRuleCondition } from "./AlertRuleCondition";
import { AlertRuleQuery } from "./AlertRuleQuery";
import { AlertRuleSend } from "./AlertRuleSend";


export class SyncAlertRulesByGroupRequestRules extends $dara.Model {
  /**
   * @remarks
   * The annotations of the rule. The key is the annotation key and the value is the annotation value.
   * 
   * @example
   * {"description":"The CPU usage remains high"}
   */
  annotations?: { [key: string]: string };
  /**
   * @remarks
   * The cause of the alert rule.
   */
  condition?: AlertRuleCondition;
  /**
   * @remarks
   * The datasource config used by this rule. If no separate data source is configured for the rule, the shared data source provided in the request body is used.
   */
  datasource?: AlertRuleDataSource;
  /**
   * @remarks
   * The display name of the alert rule, which is used to match existing rules in the same group during synchronization.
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
   * The labels of the rule. The key is the label key and the value is the label value. When you query rules, you can use labels to filter the rule list.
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
   * The alert message used when the alert rule is triggered.
   * 
   * @example
   * The CPU usage remains high
   */
  message?: string;
  /**
   * @remarks
   * The query configuration of the rule, which is used to obtain the data required to determine whether to trigger the alert.
   * 
   * This parameter is required.
   */
  query?: AlertRuleQuery;
  /**
   * @remarks
   * The alert notification configuration of the rule.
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
   * The business source (monitoring type) and the identifier of the rule business source. This value is consistent with the app code in CloudMonitor 2.0. If you do not specify this parameter, the system attempts to obtain the value from labels._cms_app_name.
   * 
   * @example
   * managed_service_for_prometheus
   */
  bizSource?: string;
  /**
   * @remarks
   * Rules in the rules list often share the same data source. In this case, you can specify the datasource config in the top-level datasource field instead of specifying it in each rule. This is an object type. For details about each field, see the datasource.* field descriptions.
   */
  datasource?: AlertRuleDataSource;
  /**
   * @remarks
   * The group to which the rules belong. A group is the minimum unit for batch rule synchronization. The displayName of an alert rule must be unique within the same group under the same userId. The API uses userId+group+rule.displayName to determine whether each rule provided in the rules parameter should be created, updated, or deleted.
   * 
   * This parameter is required.
   * 
   * @example
   * demo-cpu
   */
  group?: string;
  /**
   * @remarks
   * The list of alert rule objects for the batch synchronization operation. These alert rules must belong to the same group. The API compares all rules under the group with the rules list parameter to ensure that after the call, the rule configurations in the group under the userId are synchronized with the rules parameter:
   * ● Create: If a rule exists in the rules list but not in the database, it is created.
   * ● Update: If a rule exists in both the rules list and the database, it is updated.
   * ● Delete: If a rule does not exist in the rules list but exists in the database, it is deleted.
   * The preceding actions use the passed userId+group+rule.displayName as the unique identifier of the rule.
   * rules is a list of objects. For detailed properties of the rule objects, see the rule.* field descriptions.
   * The number of rules in a group cannot exceed 50.
   */
  rules?: SyncAlertRulesByGroupRequestRules[];
  /**
   * @remarks
   * The ID of the workspace to which the rules belong. If you do not specify this parameter, the default workspace is used. The naming convention for the default workspace is default-cms-userId-regionId.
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

