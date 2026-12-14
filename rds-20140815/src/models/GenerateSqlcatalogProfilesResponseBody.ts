// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateSQLCatalogProfilesResponseBodyTasks extends $dara.Model {
  /**
   * @remarks
   * The status of the current object. For a profile task, READY indicates that the task is completed, while PENDING or PROCESSING indicates that the task is accepted or being executed. To check the data watermark status, you must also refer to CompleteThrough.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The ID of the asynchronous task. Use DescribeTaskInfo to query switch tasks. For profile tasks, read ProfileStatus and ProfileTaskId in the template details to retrieve the status.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  taskId?: string;
  /**
   * @remarks
   * The ID of the SQL template. The format is t2_ followed by 64 lowercase hexadecimal characters. You can obtain the ID from the template list of the current instance.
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
   * The ID of the request. You can use the ID to troubleshoot issues. This is not the ID of an asynchronous task.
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

