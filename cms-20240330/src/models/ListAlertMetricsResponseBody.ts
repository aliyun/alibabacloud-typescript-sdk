// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleAlertMetricFilterDef } from "./AlertRuleAlertMetricFilterDef";
import { AlertRuleAlertMetricParamDef } from "./AlertRuleAlertMetricParamDef";


export class ListAlertMetricsResponseBodyDataExprTemplate extends $dara.Model {
  /**
   * @remarks
   * The PromQL template.
   * 
   * @example
   * sum(rate(container_cpu_usage_seconds_total[5m])) by (pod_name)
   */
  tpl?: string;
  /**
   * @remarks
   * The expression template type. Valid values: SIMPLE_EXPR_TPL and LOOP_JOIN_EXPR_TPL.
   * 
   * @example
   * SIMPLE_EXPR_TPL
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      tpl: 'tpl',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tpl: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAlertMetricsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The pre-filled level for the alert rule.
   * 
   * @example
   * CRITICAL
   */
  alertLevel?: string;
  /**
   * @remarks
   * The Chinese message template for the alert, which allows the frontend to pre-fill the message field when creating a rule.
   * 
   * @example
   * CPU使用率超过{param} %
   */
  alertMessageCn?: string;
  /**
   * @remarks
   * The English message template for the alert, which allows the frontend to pre-fill the message field when creating a rule.
   * 
   * @example
   * CPU usage exceeds {param}%
   */
  alertMessageEn?: string;
  /**
   * @remarks
   * The unique key of the metric.
   * 
   * @example
   * cpu.usage
   */
  alertMetricId?: string;
  /**
   * @remarks
   * The unit used to describe the underlying data.
   * 
   * @example
   * seconds
   */
  baseUnit?: string;
  /**
   * @remarks
   * The Chinese display name.
   * 
   * @example
   * CPU使用率
   */
  displayNameCn?: string;
  /**
   * @remarks
   * The English display name.
   * 
   * @example
   * CPU Usage
   */
  displayNameEn?: string;
  /**
   * @remarks
   * The Chinese condition description of the alert rule. The referenced param is rendered by the frontend as a user-fillable field.
   * 
   * @example
   * 当CPU使用率大于{param}时触发告警
   */
  displayStatementCn?: string;
  /**
   * @remarks
   * The Chinese condition description of the alert rule. The referenced param is rendered by the frontend as a user-fillable field.
   * 
   * @example
   * Trigger when CPU usage exceeds {param}
   */
  displayStatementEn?: string;
  /**
   * @remarks
   * The data duration for the alert rule, in seconds.
   * 
   * @example
   * 365
   */
  duration?: number;
  /**
   * @remarks
   * The query statement template.
   */
  exprTemplate?: ListAlertMetricsResponseBodyDataExprTemplate;
  /**
   * @remarks
   * The extended properties related to business scenarios:
   * - previewPromContent: Used to generate preview charts. The PromQL for the preview chart can differ from the PromQL executed by the actual rule.
   * - previewPromLabel: Used to generate label filter options in the preview chart.
   * 
   * @example
   * {"previewPromLabel":"[]","previewPromContent":"{\"previewPromQL\":\"100 - avg by(instance, ecs_instance_id, ecs_instance_name, ecs_vpc_id, ecs_zone_id, region_id) (rate(node_cpu_seconds_total{mode=\\\"idle\\\"}[2m])) * 100 \",\"unit\":\"%\",\"lines\":[]}"}
   */
  extInfo?: { [key: string]: string };
  /**
   * @remarks
   * The shared filter conditions for metrics under the group. Metrics automatically inherit these filter conditions without the need for redundant definitions at the metric level.
   */
  filters?: AlertRuleAlertMetricFilterDef[];
  /**
   * @remarks
   * The key of the group to which the metric belongs.
   * 
   * @example
   * ecs
   */
  group?: string;
  /**
   * @remarks
   * The shared parameters under the group, which are automatically inherited by all metrics. Only read-only text type parameters can be defined at the group level.
   * - If a parameter value references other parameters, the referenced parameters must be defined first.
   */
  params?: AlertRuleAlertMetricParamDef[];
  /**
   * @remarks
   * The Chinese unit of the metric.
   * 
   * @example
   * %
   */
  unitCn?: string;
  /**
   * @remarks
   * The English unit of the metric.
   * 
   * @example
   * %
   */
  unitEn?: string;
  static names(): { [key: string]: string } {
    return {
      alertLevel: 'alertLevel',
      alertMessageCn: 'alertMessageCn',
      alertMessageEn: 'alertMessageEn',
      alertMetricId: 'alertMetricId',
      baseUnit: 'baseUnit',
      displayNameCn: 'displayNameCn',
      displayNameEn: 'displayNameEn',
      displayStatementCn: 'displayStatementCn',
      displayStatementEn: 'displayStatementEn',
      duration: 'duration',
      exprTemplate: 'exprTemplate',
      extInfo: 'extInfo',
      filters: 'filters',
      group: 'group',
      params: 'params',
      unitCn: 'unitCn',
      unitEn: 'unitEn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertLevel: 'string',
      alertMessageCn: 'string',
      alertMessageEn: 'string',
      alertMetricId: 'string',
      baseUnit: 'string',
      displayNameCn: 'string',
      displayNameEn: 'string',
      displayStatementCn: 'string',
      displayStatementEn: 'string',
      duration: 'number',
      exprTemplate: ListAlertMetricsResponseBodyDataExprTemplate,
      extInfo: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      filters: { 'type': 'array', 'itemType': AlertRuleAlertMetricFilterDef },
      group: 'string',
      params: { 'type': 'array', 'itemType': AlertRuleAlertMetricParamDef },
      unitCn: 'string',
      unitEn: 'string',
    };
  }

  validate() {
    if(this.exprTemplate && typeof (this.exprTemplate as any).validate === 'function') {
      (this.exprTemplate as any).validate();
    }
    if(this.extInfo) {
      $dara.Model.validateMap(this.extInfo);
    }
    if(Array.isArray(this.filters)) {
      $dara.Model.validateArray(this.filters);
    }
    if(Array.isArray(this.params)) {
      $dara.Model.validateArray(this.params);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAlertMetricsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of alert metrics.
   */
  data?: ListAlertMetricsResponseBodyData[];
  /**
   * @remarks
   * The maximum number of results to return.
   * 
   * @example
   * 30
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * 2-1a2b-4cd5-8ef0-123456789abc
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 264C3E89-BE6E-5F82-A484-CE9C2196C7DC
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 66
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListAlertMetricsResponseBodyData },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

