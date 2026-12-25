// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleCondition } from "./AlertRuleCondition";
import { AlertRuleQuery } from "./AlertRuleQuery";
import { AlertRuleSend } from "./AlertRuleSend";


export class UpdateAlertRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The rule annotations.
   * 
   * @example
   * {"owner":"integration-test"}
   */
  annotations?: { [key: string]: string };
  /**
   * @remarks
   * The alert condition.
   */
  condition?: AlertRuleCondition;
  /**
   * @remarks
   * The display name of the rule.
   * 
   * This parameter is required.
   * 
   * @example
   * CrashLooping exception in cluster pod
   */
  displayName?: string;
  /**
   * @remarks
   * The alert check interval, in seconds.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The labels.
   * 
   * @example
   * {"env":"integration"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The alert level.
   * 
   * @example
   * INFO
   */
  level?: string;
  /**
   * @remarks
   * The notification message content of the alert rule.
   * 
   * @example
   * The number of zombie child processes for the process {{$tags.comm}} [Username: {{$tags.user}}, PID: {{$tags.pid}}] running on instance {{$tags.instanceId}} is greater than 128. Current value: {{ printf "%.0f" $value }}
   */
  message?: string;
  /**
   * @remarks
   * The query configuration.
   * 
   * This parameter is required.
   */
  query?: AlertRuleQuery;
  /**
   * @remarks
   * The alert sending configuration. If you do not specify this parameter, only alert events are generated.
   */
  send?: AlertRuleSend;
  /**
   * @remarks
   * The partition key of the alert rule. When specified, it is used together with `alertRuleId` to locate the rule to be updated. Use the existing partition key of the rule.
   * 
   * @example
   * it-pk-20260101T093000
   */
  partitionKey?: string;
  static names(): { [key: string]: string } {
    return {
      annotations: 'annotations',
      condition: 'condition',
      displayName: 'displayName',
      interval: 'interval',
      labels: 'labels',
      level: 'level',
      message: 'message',
      query: 'query',
      send: 'send',
      partitionKey: 'partitionKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      annotations: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      condition: AlertRuleCondition,
      displayName: 'string',
      interval: 'number',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      level: 'string',
      message: 'string',
      query: AlertRuleQuery,
      send: AlertRuleSend,
      partitionKey: 'string',
    };
  }

  validate() {
    if(this.annotations) {
      $dara.Model.validateMap(this.annotations);
    }
    if(this.condition && typeof (this.condition as any).validate === 'function') {
      (this.condition as any).validate();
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

