// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProcessTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The alert ID.
   * 
   * @example
   * 48091706570****
   */
  alertId?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * - **desc**: Descending order. This is the default value.
   * - **asc**: Ascending order.
   * 
   * @example
   * desc
   */
  direction?: string;
  /**
   * @remarks
   * The name of the entity.
   * 
   * @example
   * 127.0.0.1
   */
  entityName?: string;
  /**
   * @remarks
   * The type of the entity. Valid values:
   * 
   * - **ip**: IP address entity.
   * - **file**: File entity.
   * - **process**: Process entity.
   * 
   * @example
   * ip
   */
  entityType?: string;
  /**
   * @remarks
   * The UUID of the entity.
   * 
   * @example
   * 69d189e2-ec17-4676-a2fe-02969234****
   */
  entityUuid?: string;
  /**
   * @remarks
   * The UUID of the event.
   * 
   * @example
   * c1020ce1-d6a5-11e8-8298-00163e10****
   */
  eventUuid?: string;
  /**
   * @remarks
   * The UUID of the flow task execution record.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-4466***0000
   */
  executeUuid?: string;
  /**
   * @remarks
   * The field by which to sort the results.
   * 
   * > You can obtain the value of this parameter from the response of the operation.
   * 
   * @example
   * gmtCreate
   */
  orderField?: string;
  /**
   * @remarks
   * The page number of the page to return. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * Specifies the maximum number of entries to return per page in a paged query. The default number of entries for paging is 20. If the PageSize parameter is left empty, 10 entries are returned by default.
   * > Do not leave this parameter empty.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The keyword for fuzzy match. The system queries entities, response scenarios, and response parameter fields based on the keyword.
   * 
   * @example
   * 12.x.x.x
   */
  paramContent?: string;
  /**
   * @remarks
   * The end time of the query for the response time. The value is a 13-digit timestamp.
   * 
   * @example
   * 1700031183572
   */
  processActionEnd?: number;
  /**
   * @remarks
   * The start time of the query for the response time. The value is a 13-digit timestamp.
   * 
   * @example
   * 1700031183572
   */
  processActionStart?: number;
  /**
   * @remarks
   * The end time of the query for the unblocking time. The value is a 13-digit timestamp.
   * 
   * @example
   * 1700031183572
   */
  processRemoveEnd?: number;
  /**
   * @remarks
   * The start time of the query for the unblocking time. The value is a 13-digit timestamp.
   * 
   * @example
   * 1700031183572
   */
  processRemoveStart?: number;
  /**
   * @remarks
   * The UUID of the response strategy.
   * > You can call the [ListDisposeStrategy](https://help.aliyun.com/document_detail/2584440.html) operation to obtain this parameter.
   * 
   * @example
   * 92af3c79-1754-4646-9366-9ddbd1e45536_****
   */
  processStrategyUuid?: string;
  /**
   * @remarks
   * The ID of the playbook trigger.
   * 
   * @example
   * b73d0b08-f1bd-4e8f-967a-8e2982c9****
   */
  reqUuid?: string;
  /**
   * @remarks
   * The response rule ID.
   * 
   * @example
   * my-test-rule
   */
  responseRuleId?: string;
  /**
   * @remarks
   * The scenario code of the response task.
   * > You can call the [DescribeEnumItems](https://www.alibabacloud.com/help/en/security-center/developer-reference/api-sophonsoar-2022-07-28-describeenumitems) operation to obtain this parameter.
   * 
   * @example
   * event_xxx_whole_process
   */
  sceneCode?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account.
   * 
   * @example
   * 125xxxxx9870
   */
  scope?: string;
  /**
   * @remarks
   * The trigger source of the response task. The value is a string array. Valid values:
   * 
   * - **system**: Triggered by manual response to an event.
   * - **custom**: Triggered by an event based on an automatic response rule.
   * - **custom_alert**: Triggered by an alert based on an automatic response rule.
   * - **soar-manual**: Triggered by manually calling a playbook in SOAR.
   * - **soar-mdr**: Triggered by Managed Security Service.
   * 
   * @example
   * ["system"]
   */
  source?: string;
  /**
   * @remarks
   * The unique identifier of the response task.
   * 
   * > You can use this parameter to query a specific task. You can obtain the value of this parameter from the response of the operation.
   * 
   * @example
   * 150xxxxxxxxx95066
   */
  taskId?: string;
  /**
   * @remarks
   * The list of task statuses. The value is a string array. Valid values:
   * 
   * - **11**: Processing.
   * - **21**: Blocking.
   * - **22**: Isolating.
   * - **23**: Completed.
   * - **24**: Whitelisted.
   * - **20**: Successful.
   * - **90**: Failed.
   * - **91**: Unblocking failed.
   * - **92**: Isolation removal failed.
   * 
   * @example
   * ["11","21"]
   */
  taskStatus?: string;
  /**
   * @remarks
   * The trigger source of the response task. Valid values:
   * 
   * - **system**: Triggered by manual response to an event.
   * - **custom**: Triggered by an event based on an automatic response rule.
   * - **custom_alert**: Triggered by an alert based on an automatic response rule.
   * - **soar-manual**: Triggered by manually calling a playbook in SOAR.
   * - **soar-mdr**: Triggered by Managed Security Service.
   * 
   * @example
   * system
   */
  triggerSource?: string;
  /**
   * @remarks
   * The cloud services associated with the response task. The value is a string array. Valid values:
   * 
   * - **WAF**: Web Application Firewall (WAF).
   * - **CFW**: Cloud Firewall.
   * - **Aegis**: Security Center.
   * 
   * @example
   * ["WAF"]
   */
  yunCode?: string;
  static names(): { [key: string]: string } {
    return {
      alertId: 'AlertId',
      direction: 'Direction',
      entityName: 'EntityName',
      entityType: 'EntityType',
      entityUuid: 'EntityUuid',
      eventUuid: 'EventUuid',
      executeUuid: 'ExecuteUuid',
      orderField: 'OrderField',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      paramContent: 'ParamContent',
      processActionEnd: 'ProcessActionEnd',
      processActionStart: 'ProcessActionStart',
      processRemoveEnd: 'ProcessRemoveEnd',
      processRemoveStart: 'ProcessRemoveStart',
      processStrategyUuid: 'ProcessStrategyUuid',
      reqUuid: 'ReqUuid',
      responseRuleId: 'ResponseRuleId',
      sceneCode: 'SceneCode',
      scope: 'Scope',
      source: 'Source',
      taskId: 'TaskId',
      taskStatus: 'TaskStatus',
      triggerSource: 'TriggerSource',
      yunCode: 'YunCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertId: 'string',
      direction: 'string',
      entityName: 'string',
      entityType: 'string',
      entityUuid: 'string',
      eventUuid: 'string',
      executeUuid: 'string',
      orderField: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      paramContent: 'string',
      processActionEnd: 'number',
      processActionStart: 'number',
      processRemoveEnd: 'number',
      processRemoveStart: 'number',
      processStrategyUuid: 'string',
      reqUuid: 'string',
      responseRuleId: 'string',
      sceneCode: 'string',
      scope: 'string',
      source: 'string',
      taskId: 'string',
      taskStatus: 'string',
      triggerSource: 'string',
      yunCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

