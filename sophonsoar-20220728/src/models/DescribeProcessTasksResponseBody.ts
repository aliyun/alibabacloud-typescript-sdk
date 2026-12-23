// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProcessTasksResponseBodyPage extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries displayed per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 30
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeProcessTasksResponseBodyProcessTasks extends $dara.Model {
  /**
   * @remarks
   * The ID of the Alibaba Cloud account that submitted the remediation task.
   * 
   * @example
   * 123xxxx355
   */
  creator?: string;
  /**
   * @remarks
   * The name of the remediated entity.
   * 
   * @example
   * 1.1.1.x
   */
  entityName?: string;
  /**
   * @remarks
   * The type of the remediated entity.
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
   * The error code.
   * 
   * @example
   * sts_openapi.Info.DefenseSceneNotSupported
   */
  errCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * ParamError : The parameters of your request are invalid
   */
  errMsg?: string;
  /**
   * @remarks
   * The error tip.
   * 
   * @example
   * Verify that the input parameters of the components are correct
   */
  errTip?: string;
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
   * The creation time of the remediation task. The value is a 13-digit timestamp.
   * 
   * @example
   * 1700031183572
   */
  gmtCreateMillis?: number;
  /**
   * @remarks
   * The modification time of the remediation task. The value is a 13-digit timestamp.
   * 
   * @example
   * 1700031183572
   */
  gmtModifiedMillis?: number;
  /**
   * @remarks
   * The input parameters of the remediation task.
   * 
   * @example
   * {"groupuuid":"c6a9b1df-f4ac-4078-bef4-99xxxxxx"}
   */
  inputParams?: string;
  /**
   * @remarks
   * The ID of the associated policy.
   * 
   * @example
   * 92af3c79-1754-4646-9366-9ddbd1e45536_****
   */
  processStrategyUuid?: string;
  /**
   * @remarks
   * The delivery time of the remediation task. The value is a 13-digit timestamp.
   * 
   * @example
   * 1700031183572
   */
  processTime?: number;
  /**
   * @remarks
   * The location information of the registered protection settings for the task.
   * 
   * @example
   * {"Type":"WAF_RULE","RuleId":"24676384"}
   * 
   * **if can be null:**
   * true
   */
  protectionConfig?: string;
  /**
   * @remarks
   * The unblock time of the remediation task. The value is a 13-digit timestamp.
   * 
   * @example
   * 1700031183572
   */
  removeTime?: number;
  /**
   * @remarks
   * The UUID of the playbook execution record.
   * 
   * @example
   * 93e5df20-3d03-42e1-b44b-58197c71****
   */
  reqUuid?: string;
  /**
   * @remarks
   * The code of the scenario for the remediation task.
   * 
   * @example
   * event_xxx_whole_process
   */
  sceneCode?: string;
  /**
   * @remarks
   * The name of the scenario for the remediation task.
   * 
   * @example
   * waf_whole_process
   */
  sceneName?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account.
   * 
   * @example
   * 123xxxxx234
   */
  scope?: string;
  /**
   * @remarks
   * The submission source of the remediation task. Valid values:
   * 
   * - **system**: Triggered by manual remediation events.
   * - **custom**: Triggered by events based on automated response rules.
   * - **custom_alert**: Triggered by alerts based on automated response rules.
   * - **soar-manual**: Triggered by manual playbook execution in SOAR.
   * - **soar-mdr**: Triggered by Managed Security Service.
   * 
   * @example
   * system
   */
  source?: string;
  /**
   * @remarks
   * The unique identifier of the remediation task.
   * 
   * @example
   * 150xxxxxxxxx95066
   */
  taskId?: string;
  /**
   * @remarks
   * The status of the remediation task. Valid values:
   * 
   * - **11**: Remediation in progress.
   * - **21**: Blocking in progress.
   * - **22**: Isolation in progress.
   * - **23**: Ended.
   * - **24**: Whitelisted.
   * - **20**: Succeeded.
   * - **90**: Failed.
   * - **91**: Unblock failed.
   * - **92**: Isolation removal failed.
   * 
   * @example
   * 11
   */
  taskStatus?: number;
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
   * The code of the cloud service associated with the remediation task.
   * 
   * @example
   * WAF
   */
  yunCode?: string;
  static names(): { [key: string]: string } {
    return {
      creator: 'Creator',
      entityName: 'EntityName',
      entityType: 'EntityType',
      entityUuid: 'EntityUuid',
      errCode: 'ErrCode',
      errMsg: 'ErrMsg',
      errTip: 'ErrTip',
      eventUuid: 'EventUuid',
      gmtCreateMillis: 'GmtCreateMillis',
      gmtModifiedMillis: 'GmtModifiedMillis',
      inputParams: 'InputParams',
      processStrategyUuid: 'ProcessStrategyUuid',
      processTime: 'ProcessTime',
      protectionConfig: 'ProtectionConfig',
      removeTime: 'RemoveTime',
      reqUuid: 'ReqUuid',
      sceneCode: 'SceneCode',
      sceneName: 'SceneName',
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
      creator: 'string',
      entityName: 'string',
      entityType: 'string',
      entityUuid: 'string',
      errCode: 'string',
      errMsg: 'string',
      errTip: 'string',
      eventUuid: 'string',
      gmtCreateMillis: 'number',
      gmtModifiedMillis: 'number',
      inputParams: 'string',
      processStrategyUuid: 'string',
      processTime: 'number',
      protectionConfig: 'string',
      removeTime: 'number',
      reqUuid: 'string',
      sceneCode: 'string',
      sceneName: 'string',
      scope: 'string',
      source: 'string',
      taskId: 'string',
      taskStatus: 'number',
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

export class DescribeProcessTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  page?: DescribeProcessTasksResponseBodyPage;
  /**
   * @remarks
   * The list of remediation tasks.
   */
  processTasks?: DescribeProcessTasksResponseBodyProcessTasks[];
  /**
   * @remarks
   * The ID of the request. The ID is generated by Alibaba Cloud for each request and can be used for troubleshooting.
   * 
   * @example
   * E7698CFB-4E1C-5840-8EC9-691B86729E94
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      page: 'Page',
      processTasks: 'ProcessTasks',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      page: DescribeProcessTasksResponseBodyPage,
      processTasks: { 'type': 'array', 'itemType': DescribeProcessTasksResponseBodyProcessTasks },
      requestId: 'string',
    };
  }

  validate() {
    if(this.page && typeof (this.page as any).validate === 'function') {
      (this.page as any).validate();
    }
    if(Array.isArray(this.processTasks)) {
      $dara.Model.validateArray(this.processTasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

