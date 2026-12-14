// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySQLCatalogProfileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current version of the profile and user edits. When modifying, use the recently read version as ExpectedProfileVersion.
   * 
   * @example
   * 1
   */
  profileVersion?: number;
  /**
   * @remarks
   * The ID of the request, which is used for troubleshooting. This is not an asynchronous task ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the current object. For profile tasks, READY indicates completion, while PENDING or PROCESSING only indicates that the task is accepted or being executed. The data watermark status must be evaluated together with CompleteThrough.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The ID of the asynchronous task. Use DescribeTaskInfo to query switch tasks. For profile tasks, read the status back through ProfileStatus and ProfileTaskId in the template details.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  taskId?: string;
  /**
   * @remarks
   * The ID of the SQL template. The format is t2_ followed by 64 lowercase hexadecimal characters. You can obtain it from the template list of the current instance.
   * 
   * @example
   * t2_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
   */
  templateId?: string;
  static names(): { [key: string]: string } {
    return {
      profileVersion: 'ProfileVersion',
      requestId: 'RequestId',
      status: 'Status',
      taskId: 'TaskId',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      profileVersion: 'number',
      requestId: 'string',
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

