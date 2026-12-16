// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStoryboardTaskStatusResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * The asset ID, which is the media asset ID obtained after registration.
   * 
   * @example
   * xxxx77i16crgqtn96ip914bmixxxx
   */
  assetId?: string;
  /**
   * @remarks
   * The asset name.
   * 
   * @example
   * test_pre
   */
  name?: string;
  /**
   * @remarks
   * The asset status.
   * 
   * @example
   * generating
   */
  status?: string;
  /**
   * @remarks
   * The asset type. Valid values: image, audio, video, document, and text.
   * 
   * @example
   * image
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'AssetId',
      name: 'Name',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      name: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStoryboardTaskStatusResponseBodyTasks extends $dara.Model {
  /**
   * @remarks
   * The batch job ID.
   * 
   * @example
   * 123
   */
  batchJobId?: string;
  /**
   * @remarks
   * The business type.
   * 
   * @example
   * default
   */
  bizType?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-10-04T10:16:36
   */
  createdAt?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Message does not exist.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The task object ID.
   * 
   * @example
   * 130
   */
  objectId?: string;
  /**
   * @remarks
   * The download URL of the output media asset.
   * 
   * @example
   * http://*****
   */
  result?: string;
  /**
   * @remarks
   * The pre-check status. Valid values: Success: The check passed. Failed: The check failed.
   * 
   * @example
   * Success
   */
  status?: string;
  /**
   * @remarks
   * The storyboard ID.
   * 
   * @example
   * 8ee78060959871f1acd5e6e6c4586602
   */
  storyboardId?: string;
  /**
   * @remarks
   * The subtype.
   * 
   * @example
   * webApp
   */
  subType?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 96adefa2242ca97aefbd4cc1f643ea55
   */
  taskId?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 2026-06-09T10:26:26
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      batchJobId: 'BatchJobId',
      bizType: 'BizType',
      createdAt: 'CreatedAt',
      errorMessage: 'ErrorMessage',
      objectId: 'ObjectId',
      result: 'Result',
      status: 'Status',
      storyboardId: 'StoryboardId',
      subType: 'SubType',
      taskId: 'TaskId',
      updatedAt: 'UpdatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchJobId: 'string',
      bizType: 'string',
      createdAt: 'string',
      errorMessage: 'string',
      objectId: 'string',
      result: 'string',
      status: 'string',
      storyboardId: 'string',
      subType: 'string',
      taskId: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStoryboardTaskStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The output assets.
   * 
   * @example
   * [
   *   {
   *     "Status": "failed",
   *     "Type\"": "video",
   *     "Name": "shot_001"
   *   }
   * ]
   */
  artifacts?: GetStoryboardTaskStatusResponseBodyArtifacts[];
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * 8b3ea93b38634ac1a8eca40029a10f94
   */
  jobId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 01A11E66-8738-5FA9-825A-31033C5B394C
   */
  requestId?: string;
  /**
   * @remarks
   * The task list.
   * 
   * @example
   * [{
   *   "SimpleTask": []
   * }]
   */
  tasks?: GetStoryboardTaskStatusResponseBodyTasks[];
  static names(): { [key: string]: string } {
    return {
      artifacts: 'Artifacts',
      jobId: 'JobId',
      requestId: 'RequestId',
      tasks: 'Tasks',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifacts: { 'type': 'array', 'itemType': GetStoryboardTaskStatusResponseBodyArtifacts },
      jobId: 'string',
      requestId: 'string',
      tasks: { 'type': 'array', 'itemType': GetStoryboardTaskStatusResponseBodyTasks },
    };
  }

  validate() {
    if(Array.isArray(this.artifacts)) {
      $dara.Model.validateArray(this.artifacts);
    }
    if(Array.isArray(this.tasks)) {
      $dara.Model.validateArray(this.tasks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

