// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySQLCatalogProfileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current version of the profile and user edits. When you modify the profile, set ExpectedProfileVersion to the most recently read version.
   * 
   * @example
   * 1
   */
  profileVersion?: number;
  /**
   * @remarks
   * The request ID, used for troubleshooting. This is not an asynchronous task ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the current object. For a profile task, READY indicates that the task is complete, whereas PENDING or PROCESSING indicates that the task is accepted or being executed. For the data watermark status, you must check it together with CompleteThrough.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The asynchronous task identifier. Use DescribeTaskInfo to query switch tasks. For profile tasks, read the result back by using ProfileStatus and ProfileTaskId in the template details.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  taskId?: string;
  /**
   * @remarks
   * The SQL template identifier, in the format of t2_ followed by 64 lowercase hexadecimal characters. You can obtain this identifier from the template list of the current instance.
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

