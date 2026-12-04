// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecuteScheduledTaskResponseBodyTaskExecution extends $dara.Model {
  /**
   * @remarks
   * The AUTO preference for the task.
   * 
   * @example
   * none
   */
  autoPreference?: string;
  /**
   * @remarks
   * The billing ID used for the Chat callback to end billing. The format is BL-{tenantId}-{32-character hexadecimal string}. This field may be empty.
   * 
   * @example
   * BL-10000-0123456789abcdef0123456789abcdef
   */
  billingId?: string;
  /**
   * @remarks
   * The ID of the collaboration group to which the task belongs. An empty value indicates a personal task.
   * 
   * @example
   * exampleCollaborationGroupId
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * Indicates whether web search is enabled.
   */
  enableWebSearch?: boolean;
  /**
   * @remarks
   * The execution record ID.
   * 
   * @example
   * exampleExecutionId
   */
  executionId?: string;
  /**
   * @remarks
   * The execution model tier. Valid values: flagship, standard, and quick.
   * 
   * @example
   * auto
   */
  model?: string;
  /**
   * @remarks
   * The list of digital employee names.
   */
  operatingObjectName?: string[];
  /**
   * @remarks
   * The list of associated skill codes.
   */
  skillCodes?: string[];
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * exampleTaskId
   */
  taskId?: string;
  /**
   * @remarks
   * The task name.
   * 
   * @example
   * Daily Sales Data Summary
   */
  taskName?: string;
  /**
   * @remarks
   * The task understanding content.
   * 
   * @example
   * Summarize daily sales data and generate a report
   */
  taskUnderstand?: string;
  /**
   * @remarks
   * The ID of the tenant to which the task belongs.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The ID of the user who owns the task.
   * 
   * @example
   * 10001
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      autoPreference: 'autoPreference',
      billingId: 'billingId',
      collaborationGroupId: 'collaborationGroupId',
      enableWebSearch: 'enableWebSearch',
      executionId: 'executionId',
      model: 'model',
      operatingObjectName: 'operatingObjectName',
      skillCodes: 'skillCodes',
      taskId: 'taskId',
      taskName: 'taskName',
      taskUnderstand: 'taskUnderstand',
      tenantId: 'tenantId',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPreference: 'string',
      billingId: 'string',
      collaborationGroupId: 'string',
      enableWebSearch: 'boolean',
      executionId: 'string',
      model: 'string',
      operatingObjectName: { 'type': 'array', 'itemType': 'string' },
      skillCodes: { 'type': 'array', 'itemType': 'string' },
      taskId: 'string',
      taskName: 'string',
      taskUnderstand: 'string',
      tenantId: 'string',
      userId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operatingObjectName)) {
      $dara.Model.validateArray(this.operatingObjectName);
    }
    if(Array.isArray(this.skillCodes)) {
      $dara.Model.validateArray(this.skillCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ExecuteScheduledTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success, and other values indicate backend error codes.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The execution record ID.
   * 
   * @example
   * exampleExecutionId
   */
  executionId?: string;
  /**
   * @remarks
   * The error description. This field is empty if the request is successful.
   * 
   * @example
   * ok
   */
  message?: string;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The task execution metadata. This metadata can be passed through to the Chat pipeline to continue execution.
   */
  taskExecution?: ExecuteScheduledTaskResponseBodyTaskExecution;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      executionId: 'executionId',
      message: 'message',
      requestId: 'requestId',
      taskExecution: 'taskExecution',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      executionId: 'string',
      message: 'string',
      requestId: 'string',
      taskExecution: ExecuteScheduledTaskResponseBodyTaskExecution,
    };
  }

  validate() {
    if(this.taskExecution && typeof (this.taskExecution as any).validate === 'function') {
      (this.taskExecution as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

