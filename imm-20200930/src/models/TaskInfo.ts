// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TaskInfo extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * ResourceNotFound
   */
  code?: string;
  /**
   * @remarks
   * The task end time.
   * 
   * @example
   * 2021-12-24T03:01:49.480109219Z
   */
  endTime?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The specified resource project is not found.
   */
  message?: string;
  /**
   * @remarks
   * The task progress.
   * 
   * @example
   * 0
   */
  progress?: number;
  /**
   * @remarks
   * The task start time.
   * 
   * @example
   * 2021-12-24T03:01:41.662060377Z
   */
  startTime?: string;
  /**
   * @remarks
   * The task running status. Valid values:
   * 
   * - Running: The task is running.
   * 
   * - Succeeded: The task succeeded.
   * 
   * - Failed: The task failed.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The tag information of the task, used to search for tasks by tag.
   * 
   * @example
   * {"key": "val"}
   */
  tags?: { [key: string]: any };
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * c2b277b9-0d30-4882-ad6d-ad661382****
   */
  taskId?: string;
  /**
   * @remarks
   * The format is a JSON string. The content refers to the request parameter definitions for various data processing asynchronous nodes.
   * 
   * @example
   * {
   * 	"ProjectName":"test-project",
   * 	"CompressedFormat":"zip",
   * 	"TargetURI":"oss://test-bucket/output/test.zip",
   * 	"Sources":[{"URI":"oss://test-bucket/input/test.jpg"}]
   * }
   */
  taskRequestDefinition?: string;
  /**
   * @remarks
   * The task type.
   * 
   * @example
   * VideoLabelClassification
   */
  taskType?: string;
  /**
   * @remarks
   * The user-defined data.
   * 
   * @example
   * {"ID": "user1","Name": "test-user1","Avatar": "http://example.com?id=user1"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      endTime: 'EndTime',
      message: 'Message',
      progress: 'Progress',
      startTime: 'StartTime',
      status: 'Status',
      tags: 'Tags',
      taskId: 'TaskId',
      taskRequestDefinition: 'TaskRequestDefinition',
      taskType: 'TaskType',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      endTime: 'string',
      message: 'string',
      progress: 'number',
      startTime: 'string',
      status: 'string',
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      taskId: 'string',
      taskRequestDefinition: 'string',
      taskType: 'string',
      userData: 'string',
    };
  }

  validate() {
    if(this.tags) {
      $dara.Model.validateMap(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

