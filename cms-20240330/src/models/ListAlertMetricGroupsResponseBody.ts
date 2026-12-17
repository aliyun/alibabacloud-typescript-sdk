// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleAlertMetricFilterDef } from "./AlertRuleAlertMetricFilterDef";
import { AlertRuleAlertMetricParamDef } from "./AlertRuleAlertMetricParamDef";


export class ListAlertMetricGroupsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the alert metric group. You can use a period (.) as a separator to distinguish the hierarchical structure.
   * 
   * @example
   * group-ecs
   */
  alertMetricGroupId?: string;
  /**
   * @remarks
   * The list of supported data source types.
   * 
   * @example
   * ecs,rds,k8s
   */
  datasourceTypes?: string;
  /**
   * @remarks
   * The Chinese description.
   * 
   * @example
   * 用于ECS实例CPU、内存等核心指标监控
   */
  descriptionCn?: string;
  /**
   * @remarks
   * The English description.
   * 
   * @example
   * For monitoring CPU, memory and other core metrics of ECS instances
   */
  descriptionEn?: string;
  /**
   * @remarks
   * The Chinese display name.
   * 
   * @example
   * ECS instance monitoring
   */
  displayNameCn?: string;
  /**
   * @remarks
   * The English display name.
   * 
   * @example
   * ECS Instance Monitoring
   */
  displayNameEn?: string;
  /**
   * @remarks
   * The shared filters for metrics under the group. Metrics automatically inherit these filters without the need for redundant definitions at the metric level.
   */
  filters?: AlertRuleAlertMetricFilterDef[];
  /**
   * @remarks
   * The sort priority. A larger value indicates a higher priority among items at the same level.
   * 
   * @example
   * 10
   */
  orderIndex?: number;
  /**
   * @remarks
   * The shared parameters for the group, which are automatically inherited by all metrics. Only read-only text parameters can be defined at the group level. If a parameter value references other parameters, the referenced parameters must be defined first.
   */
  params?: AlertRuleAlertMetricParamDef[];
  static names(): { [key: string]: string } {
    return {
      alertMetricGroupId: 'alertMetricGroupId',
      datasourceTypes: 'datasourceTypes',
      descriptionCn: 'descriptionCn',
      descriptionEn: 'descriptionEn',
      displayNameCn: 'displayNameCn',
      displayNameEn: 'displayNameEn',
      filters: 'filters',
      orderIndex: 'orderIndex',
      params: 'params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertMetricGroupId: 'string',
      datasourceTypes: 'string',
      descriptionCn: 'string',
      descriptionEn: 'string',
      displayNameCn: 'string',
      displayNameEn: 'string',
      filters: { 'type': 'array', 'itemType': AlertRuleAlertMetricFilterDef },
      orderIndex: 'number',
      params: { 'type': 'array', 'itemType': AlertRuleAlertMetricParamDef },
    };
  }

  validate() {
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

export class ListAlertMetricGroupsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of alert metric groups.
   */
  data?: ListAlertMetricGroupsResponseBodyData[];
  /**
   * @remarks
   * The maximum number of results to return.
   * 
   * @example
   * 104
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * 2-4b9f-4a24-9a70-3c1e5b7d2048
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 123123-3213-345-9941-345345345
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
      data: { 'type': 'array', 'itemType': ListAlertMetricGroupsResponseBodyData },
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

