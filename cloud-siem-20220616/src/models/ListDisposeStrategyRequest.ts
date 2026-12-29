// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDisposeStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The UUID of the alert.
   * 
   * @example
   * sas_71e24437d2797ce8fc59692905a4****
   */
  alertUuid?: string;
  /**
   * @remarks
   * The page number of the current page. The value must be greater than or equal to 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The policy status. Valid values:
   * - 0: Invalid.
   * - 1: Valid.
   * 
   * @example
   * 0
   */
  effectiveStatus?: number;
  /**
   * @remarks
   * The end time of the query. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1577808000000
   */
  endTime?: number;
  /**
   * @remarks
   * The identity value of the entity. You can perform a fuzzy search for the entity to be handled.
   * 
   * @example
   * test22.php
   */
  entityIdentity?: string;
  /**
   * @remarks
   * The entity type. Valid values:
   * - ip: IP address.
   * - process: Process.
   * - file: File.
   * 
   * @example
   * ip
   */
  entityType?: string;
  /**
   * @remarks
   * The list of entity UUIDs.
   */
  entityUuidList?: string[];
  /**
   * @remarks
   * The grouping dimension.
   * 
   * @example
   * Incident
   */
  groupBy?: string;
  /**
   * @remarks
   * The grouping key.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef
   */
  groupKey?: string;
  /**
   * @remarks
   * The ID of the incident.
   * 
   * @example
   * 49670d3bbf7aa9556a2fff3dbaa9****
   */
  incidentUuid?: string;
  /**
   * @remarks
   * The maximum number of records to return in a single query.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page.
   * 
   * @example
   * AAAAAGrq****
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * - desc: Descending order.
   * - asc: Ascending order.
   * 
   * @example
   * desc
   */
  order?: string;
  /**
   * @remarks
   * The sort field. Valid values:
   * - GmtModified: Sort by update time.
   * - GmtCreate: Sort by creation time.
   * - FinishTime: Sort by policy end time.
   * 
   * @example
   * GmtModified
   */
  orderField?: string;
  /**
   * @remarks
   * The number of entries per page. Maximum value: 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The unique name of the playbook.
   * 
   * @example
   * WafBlockIP
   */
  playbookName?: string;
  /**
   * @remarks
   * The playbook type. Valid values:
   * - system: Manual response.
   * - custom: Event-triggered playbook.
   * - custom_alert: Alert-triggered playbook.
   * - soar-manual: Manually run playbook.
   * - soar-mdr: MDR-run playbook.
   * 
   * @example
   * system
   */
  playbookTypes?: string;
  /**
   * @remarks
   * The UUID of the playbook.
   * 
   * @example
   * system_aliyun_clb_process_book
   */
  playbookUuid?: string;
  /**
   * @remarks
   * The query mode.
   * 
   * @example
   * Group
   */
  queryMode?: string;
  /**
   * @remarks
   * The region where the data management center of Threat Analysis and Response is located. You must select the region of the management center based on the region where your assets are located. Valid values:
   * - cn-hangzhou: Assets are located in the Chinese mainland and Hong Kong (China).
   * - ap-southeast-1: Assets are located outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the response rule.
   * 
   * @example
   * 709276
   */
  responseRuleId?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the member whose view the administrator switches to.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  /**
   * @remarks
   * The view type. Valid values:
   * - 0: Current Alibaba Cloud account view.
   * - 1: View of all accounts in the enterprise.
   * 
   * @example
   * 1
   */
  roleType?: number;
  /**
   * @remarks
   * The ID of the Security Orchestration, Automation, and Response (SOAR) response policy.
   * 
   * @example
   * a50a49b7-6044-4593-ab15-2b46567c****
   */
  sophonTaskId?: string;
  /**
   * @remarks
   * The start time of the query. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1577808000000
   */
  startTime?: number;
  /**
   * @remarks
   * The status of the response policy.
   * 
   * @example
   * 200
   */
  status?: number;
  /**
   * @remarks
   * The ID of the response policy.
   * 
   * @example
   * 577bbf90-a770-44a7-8154-586aa2d3****
   */
  strategyId?: string;
  static names(): { [key: string]: string } {
    return {
      alertUuid: 'AlertUuid',
      currentPage: 'CurrentPage',
      effectiveStatus: 'EffectiveStatus',
      endTime: 'EndTime',
      entityIdentity: 'EntityIdentity',
      entityType: 'EntityType',
      entityUuidList: 'EntityUuidList',
      groupBy: 'GroupBy',
      groupKey: 'GroupKey',
      incidentUuid: 'IncidentUuid',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      order: 'Order',
      orderField: 'OrderField',
      pageSize: 'PageSize',
      playbookName: 'PlaybookName',
      playbookTypes: 'PlaybookTypes',
      playbookUuid: 'PlaybookUuid',
      queryMode: 'QueryMode',
      regionId: 'RegionId',
      responseRuleId: 'ResponseRuleId',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
      sophonTaskId: 'SophonTaskId',
      startTime: 'StartTime',
      status: 'Status',
      strategyId: 'StrategyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertUuid: 'string',
      currentPage: 'number',
      effectiveStatus: 'number',
      endTime: 'number',
      entityIdentity: 'string',
      entityType: 'string',
      entityUuidList: { 'type': 'array', 'itemType': 'string' },
      groupBy: 'string',
      groupKey: 'string',
      incidentUuid: 'string',
      maxResults: 'number',
      nextToken: 'string',
      order: 'string',
      orderField: 'string',
      pageSize: 'number',
      playbookName: 'string',
      playbookTypes: 'string',
      playbookUuid: 'string',
      queryMode: 'string',
      regionId: 'string',
      responseRuleId: 'string',
      roleFor: 'number',
      roleType: 'number',
      sophonTaskId: 'string',
      startTime: 'number',
      status: 'number',
      strategyId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.entityUuidList)) {
      $dara.Model.validateArray(this.entityUuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

