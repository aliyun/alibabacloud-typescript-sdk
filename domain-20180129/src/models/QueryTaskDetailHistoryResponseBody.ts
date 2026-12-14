// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryTaskDetailHistoryResponseBodyCurrentPageCursor extends $dara.Model {
  /**
   * @remarks
   * The time when the task was created. The time format varies based on the site and the Lang parameter: for the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used; for the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC), and if Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-07-30 00:00:00
   */
  createTime?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The execution result of the task.
   * 
   * @example
   * Execution succeeded
   */
  errorMsg?: string;
  /**
   * @remarks
   * The instance ID of the domain name.
   * 
   * @example
   * S1234456789
   */
  instanceId?: string;
  /**
   * @remarks
   * The task detail ID.
   * 
   * @example
   * 75addb07-28a3-450e-b5ec-2342
   */
  taskDetailNo?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 75addb07-28a3-450e-b5ec-test
   */
  taskNo?: string;
  /**
   * @remarks
   * The task status. Valid values:
   * - **WAITING_EXECUTE**: pending execution
   * - **EXECUTING**: executing
   * - **EXECUTE_SUCCESS**: succeeded
   * - **EXECUTE_FAILURE**: failed
   * 
   * @example
   * EXECUTE_SUCCESS
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task status code. Valid values:
   * - **0**: pending execution
   * - **1**: executing
   * - **2**: succeeded
   * - **3**: failed
   * 
   * @example
   * 2
   */
  taskStatusCode?: number;
  /**
   * @remarks
   * The node type. Valid values:
   * - **CHG_HOLDER**: modify registrant information
   * - **CHG_DNS**: modify DNS
   * - **SET_WHOIS_PROTECT**: Settings for privacy protection
   * - **UPDATE_ADMIN_CONTACT**: modify admin contact information
   * - **UPDATE_BILLING_CONTACT**: modify billing contact information
   * - **UPDATE_TECH_CONTACT**: modify tech contact information
   * - **SET_UPDATE_PROHIBITED**: Settings for domain name security lock
   * - **SET_TRANSFER_PROHIBITED**: Settings for the lock to transfer a domain name to another Alibaba Cloud account
   * - **ORDER_ACTIVATE**: create registration order
   * - **ORDER_RENEW**: create renewal order
   * - **ORDER_REDEEM**: create redemption order
   * - **CREATE_DNSHOST**: create DNS host
   * - **UPDATE_DNSHOST**: update DNS host
   * - **SYNC_DNSHOST**: DNS host synchronization
   * 
   * @example
   * CHG_DNS
   */
  taskType?: string;
  /**
   * @remarks
   * The description of the task type.
   * 
   * @example
   * Modify DNS
   */
  taskTypeDescription?: string;
  /**
   * @remarks
   * The number of retries for the task detail.
   * 
   * @example
   * 0
   */
  tryCount?: number;
  /**
   * @remarks
   * The time when the task detail was last executed. The time format varies based on the site and the Lang parameter: for the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used; for the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC), and if Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-07-30 00:00:00
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      domainName: 'DomainName',
      errorMsg: 'ErrorMsg',
      instanceId: 'InstanceId',
      taskDetailNo: 'TaskDetailNo',
      taskNo: 'TaskNo',
      taskStatus: 'TaskStatus',
      taskStatusCode: 'TaskStatusCode',
      taskType: 'TaskType',
      taskTypeDescription: 'TaskTypeDescription',
      tryCount: 'TryCount',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      domainName: 'string',
      errorMsg: 'string',
      instanceId: 'string',
      taskDetailNo: 'string',
      taskNo: 'string',
      taskStatus: 'string',
      taskStatusCode: 'number',
      taskType: 'string',
      taskTypeDescription: 'string',
      tryCount: 'number',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryTaskDetailHistoryResponseBodyNextPageCursor extends $dara.Model {
  /**
   * @remarks
   * The time when the task was created. The time format varies based on the site and the Lang parameter: for the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used; for the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC), and if Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-07-30 00:00:00
   */
  createTime?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The execution result of the task.
   * 
   * @example
   * The domain name has an update prohibition lock
   */
  errorMsg?: string;
  /**
   * @remarks
   * The instance ID of the domain name.
   * 
   * @example
   * S1234567890
   */
  instanceId?: string;
  /**
   * @remarks
   * The task detail ID.
   * 
   * @example
   * 75addb07-28a3-450e-b5ec-2424
   */
  taskDetailNo?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 75addb07-28a3-450e-b5ec-test
   */
  taskNo?: string;
  /**
   * @remarks
   * The task status. Valid values:
   * - **WAITING_EXECUTE**: pending execution
   * - **EXECUTING**: executing
   * - **EXECUTE_SUCCESS**: succeeded
   * - **EXECUTE_FAILURE**: failed
   * 
   * @example
   * EXECUTE_FAILURE
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task status code. Valid values:
   * - **0**: pending execution
   * - **1**: executing
   * - **2**: succeeded
   * - **3**: failed
   * 
   * @example
   * 3
   */
  taskStatusCode?: number;
  /**
   * @remarks
   * The node type. Valid values:
   * - **CHG_HOLDER**: modify registrant information
   * - **CHG_DNS**: modify DNS
   * - **SET_WHOIS_PROTECT**: Settings for privacy protection
   * - **UPDATE_ADMIN_CONTACT**: modify admin contact information
   * - **UPDATE_BILLING_CONTACT**: modify billing contact information
   * - **UPDATE_TECH_CONTACT**: modify tech contact information
   * - **SET_UPDATE_PROHIBITED**: Settings for domain name security lock
   * - **SET_TRANSFER_PROHIBITED**: Settings for the lock to transfer a domain name to another Alibaba Cloud account
   * - **ORDER_ACTIVATE**: create registration order
   * - **ORDER_RENEW**: create renewal order
   * - **ORDER_REDEEM**: create redemption order
   * - **CREATE_DNSHOST**: create DNS host
   * - **UPDATE_DNSHOST**: update DNS host
   * - **SYNC_DNSHOST**: DNS host synchronization
   * 
   * @example
   * CHG_DNS
   */
  taskType?: string;
  /**
   * @remarks
   * The description of the task type.
   * 
   * @example
   * Modify DNS
   */
  taskTypeDescription?: string;
  /**
   * @remarks
   * The number of retries for the task detail.
   * 
   * @example
   * 5
   */
  tryCount?: number;
  /**
   * @remarks
   * The time when the task detail was last executed. The time format varies based on the site and the Lang parameter: for the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used; for the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC), and if Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-07-30 00:00:00
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      domainName: 'DomainName',
      errorMsg: 'ErrorMsg',
      instanceId: 'InstanceId',
      taskDetailNo: 'TaskDetailNo',
      taskNo: 'TaskNo',
      taskStatus: 'TaskStatus',
      taskStatusCode: 'TaskStatusCode',
      taskType: 'TaskType',
      taskTypeDescription: 'TaskTypeDescription',
      tryCount: 'TryCount',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      domainName: 'string',
      errorMsg: 'string',
      instanceId: 'string',
      taskDetailNo: 'string',
      taskNo: 'string',
      taskStatus: 'string',
      taskStatusCode: 'number',
      taskType: 'string',
      taskTypeDescription: 'string',
      tryCount: 'number',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryTaskDetailHistoryResponseBodyObjects extends $dara.Model {
  /**
   * @remarks
   * The time when the task was created. The time format varies based on the site and the Lang parameter: for the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used; for the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC), and if Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-07-30 00:00:00
   */
  createTime?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The execution result of the task.
   * 
   * @example
   * The domain name has an update prohibition lock
   */
  errorMsg?: string;
  /**
   * @remarks
   * The instance ID of the domain name.
   * 
   * @example
   * S123456789
   */
  instanceId?: string;
  /**
   * @remarks
   * The task detail ID.
   * 
   * @example
   * 75addb07-28a3-450e-b5ec-4234
   */
  taskDetailNo?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 75addb07-28a3-450e-b5ec-test
   */
  taskNo?: string;
  /**
   * @remarks
   * The task status. Valid values:
   * - **WAITING_EXECUTE**: pending execution
   * - **EXECUTING**: executing
   * - **EXECUTE_SUCCESS**: succeeded
   * - **EXECUTE_FAILURE**: failed
   * 
   * @example
   * EXECUTE_FAILURE
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task status code. Valid values:
   * - **0**: pending execution
   * - **1**: executing
   * - **2**: succeeded
   * - **3**: failed
   * 
   * @example
   * 3
   */
  taskStatusCode?: number;
  /**
   * @remarks
   * The node type. Valid values:
   * - **CHG_HOLDER**: modify registrant information
   * - **CHG_DNS**: modify DNS
   * - **SET_WHOIS_PROTECT**: Settings for privacy protection
   * - **UPDATE_ADMIN_CONTACT**: modify admin contact information
   * - **UPDATE_BILLING_CONTACT**: modify billing contact information
   * - **UPDATE_TECH_CONTACT**: modify tech contact information
   * - **SET_UPDATE_PROHIBITED**: Settings for domain name security lock
   * - **SET_TRANSFER_PROHIBITED**: Settings for the lock to transfer a domain name to another Alibaba Cloud account
   * - **ORDER_ACTIVATE**: create registration order
   * - **ORDER_RENEW**: create renewal order
   * - **ORDER_REDEEM**: create redemption order
   * - **CREATE_DNSHOST**: create DNS host
   * - **UPDATE_DNSHOST**: update DNS host
   * - **SYNC_DNSHOST**: DNS host synchronization
   * 
   * @example
   * CHG_DNS
   */
  taskType?: string;
  /**
   * @remarks
   * The description of the task type.
   * 
   * @example
   * Modify DNS
   */
  taskTypeDescription?: string;
  /**
   * @remarks
   * The number of retries for the task detail.
   * 
   * @example
   * 5
   */
  tryCount?: number;
  /**
   * @remarks
   * The time when the task detail was last executed. The time format varies based on the site and the Lang parameter: for the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used; for the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC), and if Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-07-30 00:00:00
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      domainName: 'DomainName',
      errorMsg: 'ErrorMsg',
      instanceId: 'InstanceId',
      taskDetailNo: 'TaskDetailNo',
      taskNo: 'TaskNo',
      taskStatus: 'TaskStatus',
      taskStatusCode: 'TaskStatusCode',
      taskType: 'TaskType',
      taskTypeDescription: 'TaskTypeDescription',
      tryCount: 'TryCount',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      domainName: 'string',
      errorMsg: 'string',
      instanceId: 'string',
      taskDetailNo: 'string',
      taskNo: 'string',
      taskStatus: 'string',
      taskStatusCode: 'number',
      taskType: 'string',
      taskTypeDescription: 'string',
      tryCount: 'number',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryTaskDetailHistoryResponseBodyPrePageCursor extends $dara.Model {
  /**
   * @remarks
   * The time when the task was created. The time format varies based on the site and the Lang parameter: for the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used; for the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC), and if Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-07-30 00:00:00
   */
  createTime?: string;
  /**
   * @remarks
   * The domain name.
   * 
   * @example
   * example.com
   */
  domainName?: string;
  /**
   * @remarks
   * The execution result of the task.
   * 
   * @example
   * The domain name has an update prohibition lock
   */
  errorMsg?: string;
  /**
   * @remarks
   * The instance ID of the domain name.
   * 
   * @example
   * S123456789
   */
  instanceId?: string;
  /**
   * @remarks
   * The task detail ID.
   * 
   * @example
   * 75addb07-28a3-450e-b5ec-123
   */
  taskDetailNo?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 75addb07-28a3-450e-b5ec-test
   */
  taskNo?: string;
  /**
   * @remarks
   * The task status. Valid values:
   * - **WAITING_EXECUTE**: pending execution
   * - **EXECUTING**: executing
   * - **EXECUTE_SUCCESS**: succeeded
   * - **EXECUTE_FAILURE**: failed
   * 
   * @example
   * EXECUTE_FAILURE
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task status code. Valid values:
   * - **0**: pending execution
   * - **1**: executing
   * - **2**: succeeded
   * - **3**: failed
   * 
   * @example
   * 3
   */
  taskStatusCode?: number;
  /**
   * @remarks
   * The node type. Valid values:
   * - **CHG_HOLDER**: modify registrant information
   * - **CHG_DNS**: modify DNS
   * - **SET_WHOIS_PROTECT**: Settings for privacy protection
   * - **UPDATE_ADMIN_CONTACT**: modify admin contact information
   * - **UPDATE_BILLING_CONTACT**: modify billing contact information
   * - **UPDATE_TECH_CONTACT**: modify tech contact information
   * - **SET_UPDATE_PROHIBITED**: Settings for domain name security lock
   * - **SET_TRANSFER_PROHIBITED**: Settings for the lock to transfer a domain name to another Alibaba Cloud account
   * - **ORDER_ACTIVATE**: create registration order
   * - **ORDER_RENEW**: create renewal order
   * - **ORDER_REDEEM**: create redemption order
   * - **CREATE_DNSHOST**: create DNS host
   * - **UPDATE_DNSHOST**: update DNS host
   * - **SYNC_DNSHOST**: DNS host synchronization
   * 
   * @example
   * CHG_DNS
   */
  taskType?: string;
  /**
   * @remarks
   * The description of the task type.
   * 
   * @example
   * Modify DNS
   */
  taskTypeDescription?: string;
  /**
   * @remarks
   * The number of retries for the task detail.
   * 
   * @example
   * 5
   */
  tryCount?: number;
  /**
   * @remarks
   * The time when the task detail was last executed. The time format varies based on the site and the Lang parameter: for the Chinese site, the format is yyyy-MM-dd HH:mm:ss and the default time zone of the JVM runtime is used; for the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC), and if Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2019-07-30 00:00:00
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      domainName: 'DomainName',
      errorMsg: 'ErrorMsg',
      instanceId: 'InstanceId',
      taskDetailNo: 'TaskDetailNo',
      taskNo: 'TaskNo',
      taskStatus: 'TaskStatus',
      taskStatusCode: 'TaskStatusCode',
      taskType: 'TaskType',
      taskTypeDescription: 'TaskTypeDescription',
      tryCount: 'TryCount',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      domainName: 'string',
      errorMsg: 'string',
      instanceId: 'string',
      taskDetailNo: 'string',
      taskNo: 'string',
      taskStatus: 'string',
      taskStatusCode: 'number',
      taskType: 'string',
      taskTypeDescription: 'string',
      tryCount: 'number',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryTaskDetailHistoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The cursor of the current page.
   */
  currentPageCursor?: QueryTaskDetailHistoryResponseBodyCurrentPageCursor;
  /**
   * @remarks
   * The cursor of the next page.
   */
  nextPageCursor?: QueryTaskDetailHistoryResponseBodyNextPageCursor;
  /**
   * @remarks
   * The task detail information.
   */
  objects?: QueryTaskDetailHistoryResponseBodyObjects[];
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 2
   */
  pageSize?: number;
  /**
   * @remarks
   * The cursor of the previous page.
   */
  prePageCursor?: QueryTaskDetailHistoryResponseBodyPrePageCursor;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * 548CAE74-88F8-402F-8C12-97E747389C51
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      currentPageCursor: 'CurrentPageCursor',
      nextPageCursor: 'NextPageCursor',
      objects: 'Objects',
      pageSize: 'PageSize',
      prePageCursor: 'PrePageCursor',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPageCursor: QueryTaskDetailHistoryResponseBodyCurrentPageCursor,
      nextPageCursor: QueryTaskDetailHistoryResponseBodyNextPageCursor,
      objects: { 'type': 'array', 'itemType': QueryTaskDetailHistoryResponseBodyObjects },
      pageSize: 'number',
      prePageCursor: QueryTaskDetailHistoryResponseBodyPrePageCursor,
      requestId: 'string',
    };
  }

  validate() {
    if(this.currentPageCursor && typeof (this.currentPageCursor as any).validate === 'function') {
      (this.currentPageCursor as any).validate();
    }
    if(this.nextPageCursor && typeof (this.nextPageCursor as any).validate === 'function') {
      (this.nextPageCursor as any).validate();
    }
    if(Array.isArray(this.objects)) {
      $dara.Model.validateArray(this.objects);
    }
    if(this.prePageCursor && typeof (this.prePageCursor as any).validate === 'function') {
      (this.prePageCursor as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

