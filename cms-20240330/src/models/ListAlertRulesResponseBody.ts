// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertRuleCondition } from "./AlertRuleCondition";
import { AlertRuleDataSource } from "./AlertRuleDataSource";
import { AlertRuleQuery } from "./AlertRuleQuery";
import { AlertRuleSend } from "./AlertRuleSend";


export class ListAlertRulesResponseBodyData extends $dara.Model {
  /**
   * @example
   * b3af7daa-7545-4975-a077-81d7f65f299f
   */
  alertRuleId?: string;
  annotations?: { [key: string]: string };
  /**
   * @example
   * log_audit
   */
  bizSource?: string;
  condition?: AlertRuleCondition;
  /**
   * @example
   * integrationCenter
   */
  createdBy?: string;
  datasource?: AlertRuleDataSource;
  /**
   * @example
   * CMS_BASIC_DS
   */
  datasourceType?: string;
  /**
   * @example
   * 集群Pod出现CrashLooping异常
   */
  displayName?: string;
  /**
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @example
   * 1751608363000
   */
  gmtCreate?: number;
  /**
   * @example
   * 1751608363000
   */
  gmtModified?: number;
  /**
   * @example
   * 60
   */
  interval?: number;
  labels?: { [key: string]: string };
  /**
   * @example
   * INFO
   */
  level?: string;
  /**
   * @example
   * 运行在实例{{$tags.instanceId}}上的进程{{$tags.comm}}【用户名：{{$tags.user}}，pid：{{$tags.pid}}】的僵尸子进程数量大于 128，当前值{{ printf "%.0f" $value }}
   */
  message?: string;
  observeResourceGlobalScope?: boolean;
  /**
   * @example
   * app-1,app-2
   */
  observeResourceList?: string;
  /**
   * @example
   * apm.service
   */
  observeResourceType?: string;
  query?: AlertRuleQuery;
  /**
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  send?: AlertRuleSend;
  /**
   * @example
   * 3
   */
  severityFlags?: number;
  /**
   * @example
   * Ok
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
      annotations: 'annotations',
      bizSource: 'bizSource',
      condition: 'condition',
      createdBy: 'createdBy',
      datasource: 'datasource',
      datasourceType: 'datasourceType',
      displayName: 'displayName',
      enabled: 'enabled',
      gmtCreate: 'gmtCreate',
      gmtModified: 'gmtModified',
      interval: 'interval',
      labels: 'labels',
      level: 'level',
      message: 'message',
      observeResourceGlobalScope: 'observeResourceGlobalScope',
      observeResourceList: 'observeResourceList',
      observeResourceType: 'observeResourceType',
      query: 'query',
      regionId: 'regionId',
      send: 'send',
      severityFlags: 'severityFlags',
      status: 'status',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleId: 'string',
      annotations: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      bizSource: 'string',
      condition: AlertRuleCondition,
      createdBy: 'string',
      datasource: AlertRuleDataSource,
      datasourceType: 'string',
      displayName: 'string',
      enabled: 'boolean',
      gmtCreate: 'number',
      gmtModified: 'number',
      interval: 'number',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      level: 'string',
      message: 'string',
      observeResourceGlobalScope: 'boolean',
      observeResourceList: 'string',
      observeResourceType: 'string',
      query: AlertRuleQuery,
      regionId: 'string',
      send: AlertRuleSend,
      severityFlags: 'number',
      status: 'string',
      workspace: 'string',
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

export class ListAlertRulesResponseBody extends $dara.Model {
  data?: ListAlertRulesResponseBodyData[];
  /**
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @example
   * 2-ba4d-4b9f-aa24-dcb067a30f1c
   */
  nextToken?: string;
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
   * @remarks
   * Id of the request
   * 
   * @example
   * A7488E71-8287-5C58-8CB6-7C6758750D9A
   */
  requestId?: string;
  /**
   * @example
   * 81
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListAlertRulesResponseBodyData },
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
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

