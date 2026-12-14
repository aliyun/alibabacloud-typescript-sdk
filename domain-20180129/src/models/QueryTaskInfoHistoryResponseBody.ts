// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryTaskInfoHistoryResponseBodyCurrentPageCursor extends $dara.Model {
  /**
   * @remarks
   * The IP address of the user when the task was submitted.
   * 
   * @example
   * 127.0.0.1
   */
  clientip?: string;
  /**
   * @remarks
   * The time when the task was created. The time format is determined by the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss in the default time zone of the service runtime. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2017-11-01 17:22:51
   */
  createTime?: string;
  /**
   * @remarks
   * The timestamp when the task was created.
   * 
   * @example
   * 1509528171000
   */
  createTimeLong?: number;
  /**
   * @remarks
   * The task number.
   * 
   * @example
   * aa634d3f-927e-4d17-9d2c-test
   */
  taskNo?: string;
  /**
   * @remarks
   * The number of domain names included in the task.
   * 
   * @example
   * 1
   */
  taskNum?: number;
  /**
   * @remarks
   * The task status. Valid values:
   * - **WAITING_EXECUTE**: Pending.
   * - **EXECUTING**: In progress.
   * - **COMPLETE**: Completed.
   * 
   * @example
   * COMPLETE
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task status code. Valid values:
   * - **1**: Pending.
   * - **2**: In progress.
   * - **3**: Completed.
   * 
   * @example
   * 3
   */
  taskStatusCode?: number;
  /**
   * @remarks
   * The node type. Valid values:
   * - **CHG_HOLDER**: Modifies registrant information.
   * - **CHG_DNS**: Modifies DNS settings.
   * - **SET_WHOIS_PROTECT**: Enables privacy protection.
   * - **UPDATE_ADMIN_CONTACT**: Modifies administrator contact information.
   * - **UPDATE_BILLING_CONTACT**: Modifies billing contact information.
   * - **UPDATE_TECH_CONTACT**: Modifies technical contact information.
   * - **SET_UPDATE_PROHIBITED**: Enables the domain name security lock.
   * - **SET_TRANSFER_PROHIBITED**: Enables the lock to transfer a domain name to another Alibaba Cloud account.
   * - **ORDER_ACTIVATE**: Creates a registration order.
   * - **ORDER_RENEW**: Creates a renewal order.
   * - **ORDER_REDEEM**: Creates a redemption order.
   * - **CREATE_DNSHOST**: Creates a DNS host.
   * - **UPDATE_DNSHOST**: Updates a DNS host.
   * - **UPDATE_REGISTRANT_CONTACT**: Modifies registrant contact information.
   * - **DELETE_DOMAIN**: Deletes a domain name.
   * - **SYNC_DNSHOST**: DNS host synchronization.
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
  static names(): { [key: string]: string } {
    return {
      clientip: 'Clientip',
      createTime: 'CreateTime',
      createTimeLong: 'CreateTimeLong',
      taskNo: 'TaskNo',
      taskNum: 'TaskNum',
      taskStatus: 'TaskStatus',
      taskStatusCode: 'TaskStatusCode',
      taskType: 'TaskType',
      taskTypeDescription: 'TaskTypeDescription',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientip: 'string',
      createTime: 'string',
      createTimeLong: 'number',
      taskNo: 'string',
      taskNum: 'number',
      taskStatus: 'string',
      taskStatusCode: 'number',
      taskType: 'string',
      taskTypeDescription: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryTaskInfoHistoryResponseBodyNextPageCursor extends $dara.Model {
  /**
   * @remarks
   * The IP address of the user when the task was submitted.
   * 
   * @example
   * 127.0.0.1
   */
  clientip?: string;
  /**
   * @remarks
   * The time when the task was created. The time format is determined by the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss in the default time zone of the service runtime. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2017-10-27 13:07:07
   */
  createTime?: string;
  /**
   * @remarks
   * The time when the task was created.
   * 
   * @example
   * 1509080827000
   */
  createTimeLong?: number;
  /**
   * @remarks
   * The task number.
   * 
   * @example
   * 8f112aa1-98be-48c3-82f8-test
   */
  taskNo?: string;
  /**
   * @remarks
   * The number of domain names included in the task.
   * 
   * @example
   * 15
   */
  taskNum?: number;
  /**
   * @remarks
   * The task status. Valid values:
   * - **WAITING_EXECUTE**: Pending.
   * - **EXECUTING**: In progress.
   * - **COMPLETE**: Completed.
   * 
   * @example
   * COMPLETE
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task status code. Valid values:
   * - **1**: Pending.
   * - **2**: In progress.
   * - **3**: Completed.
   * 
   * @example
   * 3
   */
  taskStatusCode?: number;
  /**
   * @remarks
   * The node type. Valid values:
   * - **CHG_HOLDER**: Modifies registrant information.
   * - **CHG_DNS**: Modifies DNS settings.
   * - **SET_WHOIS_PROTECT**: Enables privacy protection.
   * - **UPDATE_ADMIN_CONTACT**: Modifies administrator contact information.
   * - **UPDATE_BILLING_CONTACT**: Modifies billing contact information.
   * - **UPDATE_TECH_CONTACT**: Modifies technical contact information.
   * - **SET_UPDATE_PROHIBITED**: Enables the domain name security lock.
   * - **SET_TRANSFER_PROHIBITED**: Enables the lock to transfer a domain name to another Alibaba Cloud account.
   * - **ORDER_ACTIVATE**: Creates a registration order.
   * - **ORDER_RENEW**: Creates a renewal order.
   * - **ORDER_REDEEM**: Creates a redemption order.
   * - **CREATE_DNSHOST**: Creates a DNS host.
   * - **UPDATE_DNSHOST**: Updates a DNS host.
   * - **UPDATE_REGISTRANT_CONTACT**: Modifies registrant contact information.
   * - **DELETE_DOMAIN**: Deletes a domain name.
   * - **SYNC_DNSHOST**: DNS host synchronization.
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
  static names(): { [key: string]: string } {
    return {
      clientip: 'Clientip',
      createTime: 'CreateTime',
      createTimeLong: 'CreateTimeLong',
      taskNo: 'TaskNo',
      taskNum: 'TaskNum',
      taskStatus: 'TaskStatus',
      taskStatusCode: 'TaskStatusCode',
      taskType: 'TaskType',
      taskTypeDescription: 'TaskTypeDescription',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientip: 'string',
      createTime: 'string',
      createTimeLong: 'number',
      taskNo: 'string',
      taskNum: 'number',
      taskStatus: 'string',
      taskStatusCode: 'number',
      taskType: 'string',
      taskTypeDescription: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryTaskInfoHistoryResponseBodyObjects extends $dara.Model {
  /**
   * @remarks
   * The IP address of the user when the task was submitted.
   * 
   * @example
   * 127.0.0.1
   */
  clientip?: string;
  /**
   * @remarks
   * The time when the task was created. The time format is determined by the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss in the default time zone of the service runtime. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2017-11-01 17:22:51
   */
  createTime?: string;
  /**
   * @remarks
   * The time when the task was created.
   * 
   * @example
   * 1509528171000
   */
  createTimeLong?: number;
  /**
   * @remarks
   * The task number.
   * 
   * @example
   * aa634d3f-927e-4d17-9d2c-test
   */
  taskNo?: string;
  /**
   * @remarks
   * The number of domain names included in the task.
   * 
   * @example
   * 1
   */
  taskNum?: number;
  /**
   * @remarks
   * The task status. Valid values:
   * - **WAITING_EXECUTE**: Pending.
   * - **EXECUTING**: In progress.
   * - **COMPLETE**: Completed.
   * 
   * @example
   * COMPLETE
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task status code. Valid values:
   * - **1**: Pending.
   * - **2**: In progress.
   * - **3**: Completed.
   * 
   * @example
   * 3
   */
  taskStatusCode?: number;
  /**
   * @remarks
   * The node type. Valid values:
   * - **CHG_HOLDER**: Modifies registrant information.
   * - **CHG_DNS**: Modifies DNS settings.
   * - **SET_WHOIS_PROTECT**: Enables privacy protection.
   * - **UPDATE_ADMIN_CONTACT**: Modifies administrator contact information.
   * - **UPDATE_BILLING_CONTACT**: Modifies billing contact information.
   * - **UPDATE_TECH_CONTACT**: Modifies technical contact information.
   * - **SET_UPDATE_PROHIBITED**: Enables the domain name security lock.
   * - **SET_TRANSFER_PROHIBITED**: Enables the lock to transfer a domain name to another Alibaba Cloud account.
   * - **ORDER_ACTIVATE**: Creates a registration order.
   * - **ORDER_RENEW**: Creates a renewal order.
   * - **ORDER_REDEEM**: Creates a redemption order.
   * - **CREATE_DNSHOST**: Creates a DNS host.
   * - **UPDATE_DNSHOST**: Updates a DNS host.
   * - **UPDATE_REGISTRANT_CONTACT**: Modifies registrant contact information.
   * - **DELETE_DOMAIN**: Deletes a domain name.
   * - **SYNC_DNSHOST**: DNS host synchronization.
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
  static names(): { [key: string]: string } {
    return {
      clientip: 'Clientip',
      createTime: 'CreateTime',
      createTimeLong: 'CreateTimeLong',
      taskNo: 'TaskNo',
      taskNum: 'TaskNum',
      taskStatus: 'TaskStatus',
      taskStatusCode: 'TaskStatusCode',
      taskType: 'TaskType',
      taskTypeDescription: 'TaskTypeDescription',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientip: 'string',
      createTime: 'string',
      createTimeLong: 'number',
      taskNo: 'string',
      taskNum: 'number',
      taskStatus: 'string',
      taskStatusCode: 'number',
      taskType: 'string',
      taskTypeDescription: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryTaskInfoHistoryResponseBodyPrePageCursor extends $dara.Model {
  /**
   * @remarks
   * The IP address of the user when the task was submitted.
   * 
   * @example
   * 127.0.0.1
   */
  clientip?: string;
  /**
   * @remarks
   * The time when the task was created. The time format is determined by the site and the Lang parameter. For the Chinese site, the format is yyyy-MM-dd HH:mm:ss in the default time zone of the service runtime. For the international site, if Lang is set to zh, the format is yyyy-MM-dd HH:mm:ss (UTC). If Lang is set to en or other values, the format is MMM dd, yyyy HH:mm:ss (UTC).
   * 
   * @example
   * 2017-11-01 17:19:47
   */
  createTime?: string;
  /**
   * @remarks
   * The time when the task was created.
   * 
   * @example
   * 1509527987000
   */
  createTimeLong?: number;
  /**
   * @remarks
   * The task number.
   * 
   * @example
   * f9baa3d5-33b9-4c81-8847-test
   */
  taskNo?: string;
  /**
   * @remarks
   * The number of domain names included in the task.
   * 
   * @example
   * 15
   */
  taskNum?: number;
  /**
   * @remarks
   * The task status. Valid values:
   * - **WAITING_EXECUTE**: Pending.
   * - **EXECUTING**: In progress.
   * - **COMPLETE**: Completed.
   * 
   * @example
   * COMPLETE
   */
  taskStatus?: string;
  /**
   * @remarks
   * The task status code. Valid values:
   * - **1**: Pending.
   * - **2**: In progress.
   * - **3**: Completed.
   * 
   * @example
   * 3
   */
  taskStatusCode?: number;
  /**
   * @remarks
   * The node type. Valid values:
   * - **CHG_HOLDER**: Modifies registrant information.
   * - **CHG_DNS**: Modifies DNS settings.
   * - **SET_WHOIS_PROTECT**: Enables privacy protection.
   * - **UPDATE_ADMIN_CONTACT**: Modifies administrator contact information.
   * - **UPDATE_BILLING_CONTACT**: Modifies billing contact information.
   * - **UPDATE_TECH_CONTACT**: Modifies technical contact information.
   * - **SET_UPDATE_PROHIBITED**: Enables the domain name security lock.
   * - **SET_TRANSFER_PROHIBITED**: Enables the lock to transfer a domain name to another Alibaba Cloud account.
   * - **ORDER_ACTIVATE**: Creates a registration order.
   * - **ORDER_RENEW**: Creates a renewal order.
   * - **ORDER_REDEEM**: Creates a redemption order.
   * - **CREATE_DNSHOST**: Creates a DNS host.
   * - **UPDATE_DNSHOST**: Updates a DNS host.
   * - **UPDATE_REGISTRANT_CONTACT**: Modifies registrant contact information.
   * - **DELETE_DOMAIN**: Deletes a domain name.
   * - **SYNC_DNSHOST**: DNS host synchronization.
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
  static names(): { [key: string]: string } {
    return {
      clientip: 'Clientip',
      createTime: 'CreateTime',
      createTimeLong: 'CreateTimeLong',
      taskNo: 'TaskNo',
      taskNum: 'TaskNum',
      taskStatus: 'TaskStatus',
      taskStatusCode: 'TaskStatusCode',
      taskType: 'TaskType',
      taskTypeDescription: 'TaskTypeDescription',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientip: 'string',
      createTime: 'string',
      createTimeLong: 'number',
      taskNo: 'string',
      taskNum: 'number',
      taskStatus: 'string',
      taskStatusCode: 'number',
      taskType: 'string',
      taskTypeDescription: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryTaskInfoHistoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The cursor of the current page.
   */
  currentPageCursor?: QueryTaskInfoHistoryResponseBodyCurrentPageCursor;
  /**
   * @remarks
   * The cursor of the next page.
   */
  nextPageCursor?: QueryTaskInfoHistoryResponseBodyNextPageCursor;
  /**
   * @remarks
   * The task information.
   */
  objects?: QueryTaskInfoHistoryResponseBodyObjects[];
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 2
   */
  pageSize?: number;
  /**
   * @remarks
   * The cursor of the previous page.
   */
  prePageCursor?: QueryTaskInfoHistoryResponseBodyPrePageCursor;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * EB3FCCBA-CA1F-4D31-9F34-test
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
      currentPageCursor: QueryTaskInfoHistoryResponseBodyCurrentPageCursor,
      nextPageCursor: QueryTaskInfoHistoryResponseBodyNextPageCursor,
      objects: { 'type': 'array', 'itemType': QueryTaskInfoHistoryResponseBodyObjects },
      pageSize: 'number',
      prePageCursor: QueryTaskInfoHistoryResponseBodyPrePageCursor,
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

