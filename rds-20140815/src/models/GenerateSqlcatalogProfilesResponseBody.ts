// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateSQLCatalogProfilesResponseBodyTasks extends $dara.Model {
  /**
   * @remarks
   * The status of the current object. For a profile task, READY indicates that the task is complete, and PENDING or PROCESSING indicates that the task is accepted or in progress. To check the data progress status, you must also refer to CompleteThrough.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The asynchronous task identifier. For switch tasks, use DescribeTaskInfo to query the task. For profile tasks, retrieve the status by reading ProfileStatus and ProfileTaskId in the template details.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  taskId?: string;
  /**
   * @remarks
   * The SQL template identifier. The format is t2_ followed by 64 lowercase hexadecimal characters. It is obtained from the template list of the current instance.
   * 
   * @example
   * t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  templateId?: string;
  static names(): { [key: string]: string } {
    return {
      status: 'Status',
      taskId: 'TaskId',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'string',
      taskId: 'string',
      templateId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GenerateSQLCatalogProfilesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID, which is used for troubleshooting. This is not an asynchronous task ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The asynchronous profile tasks for each template.
   * 
   * @example
   * [{"TemplateId":"t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","TaskId":"00000000-0000-0000-0000-000000000001","Status":"READY"}]
   */
  tasks?: GenerateSQLCatalogProfilesResponseBodyTasks[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      tasks: 'Tasks',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      tasks: { 'type': 'array', 'itemType': GenerateSQLCatalogProfilesResponseBodyTasks },
    };
  }

  validate() {
    if(Array.isArray(this.tasks)) {
      $dara.Model.validateArray(this.tasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

