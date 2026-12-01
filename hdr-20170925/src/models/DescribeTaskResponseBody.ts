// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The task content.
   * 
   * @example
   * {"sitePairId":"s-xxxxxxxxxxxxxxxxxx","serverId":"sr-xxxxxxxxxxxxxxxxxx"}
   */
  content?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1646100927
   */
  createdTime?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The task name.
   * 
   * @example
   * hdr.task.name.TestFailoverTask
   */
  name?: string;
  /**
   * @remarks
   * The task progress percentage.
   * 
   * @example
   * 100
   */
  progress?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8F8A2274-F2A5-5782-89A0-7FA442BFA16B
   */
  requestId?: string;
  /**
   * @remarks
   * The task status.
   * 
   * @example
   * hdr.task.TestFailoverTask.waitStartFailover
   */
  statusCode?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * t-000bzkmmlwh57miq4mwh
   */
  taskId?: string;
  /**
   * @remarks
   * The last modification time.
   * 
   * @example
   * 1636452195
   */
  updatedTime?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      content: 'Content',
      createdTime: 'CreatedTime',
      message: 'Message',
      name: 'Name',
      progress: 'Progress',
      requestId: 'RequestId',
      statusCode: 'StatusCode',
      success: 'Success',
      taskId: 'TaskId',
      updatedTime: 'UpdatedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      content: 'string',
      createdTime: 'number',
      message: 'string',
      name: 'string',
      progress: 'number',
      requestId: 'string',
      statusCode: 'string',
      success: 'boolean',
      taskId: 'string',
      updatedTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

