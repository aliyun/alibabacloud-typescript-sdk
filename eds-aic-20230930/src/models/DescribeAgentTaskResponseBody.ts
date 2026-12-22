// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAgentTaskResponseBodyTasksArtifacts extends $dara.Model {
  /**
   * @remarks
   * The MIME type.
   * 
   * @example
   * image/png
   */
  contentType?: string;
  /**
   * @remarks
   * The OSS presigned download URL.
   * 
   * @example
   * https://bucket.oss-cn-hangzhou.aliyuncs.com/...
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The name of the file.
   * 
   * @example
   * screenshot.png
   */
  name?: string;
  /**
   * @remarks
   * The size of the file, in bytes.
   * 
   * @example
   * 1024
   */
  size?: number;
  /**
   * @remarks
   * The destination type of the artifact. Valid values: OSS, CLOUD_PHONE_LOCAL, and OSSFS_MOUNT. This field helps the frontend distinguish downloadable OSS artifacts from local or ossfs artifacts that only return device paths. Supported only in version 2612W1.
   * 
   * @example
   * CLOUD_PHONE_LOCAL
   */
  storageType?: string;
  /**
   * @remarks
   * The time when the artifact was uploaded, in ISO 8601 format.
   * 
   * @example
   * 2026-08-05T10:00:00+08:00
   */
  updatedTime?: string;
  /**
   * @remarks
   * The actual address of the artifact. For OSS destinations, it returns the full OSS URI (oss://bucket/key). For CLOUD_PHONE_LOCAL or OSSFS_MOUNT destinations, it returns the absolute file path on the device and does not return DownloadUrl. Supported only in version 2612W1.
   * 
   * @example
   * oss://demo-bucket/tasks/task-1/output.pptx
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      contentType: 'ContentType',
      downloadUrl: 'DownloadUrl',
      name: 'Name',
      size: 'Size',
      storageType: 'StorageType',
      updatedTime: 'UpdatedTime',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentType: 'string',
      downloadUrl: 'string',
      name: 'string',
      size: 'number',
      storageType: 'string',
      updatedTime: 'string',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAgentTaskResponseBodyTasksInputFiles extends $dara.Model {
  /**
   * @remarks
   * The name of the OSS bucket. This field is not returned for device attachments.
   * 
   * @example
   * aic-task-input-hangzhou
   */
  bucket?: string;
  /**
   * @remarks
   * The freshly signed OSS GET download URL with an expiration time, issued by the control plane. This field is not returned for device attachments or when the signing process fails.
   * 
   * @example
   * https://aic-task-input-hangzhou.oss-cn-hangzhou.aliyuncs.com/...?x-oss-signature=...
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The display name of the attachment. It is provided by the frontend or derived by the control plane from the last segment of the address.
   * 
   * @example
   * test-photo.png
   */
  name?: string;
  /**
   * @remarks
   * The key of the OSS object (the pure key after URL decoding). This field is not returned for device attachments.
   * 
   * @example
   * 1234567890123456/task-input/req-abc/photo.png
   */
  objectKey?: string;
  /**
   * @remarks
   * The source type of the attachment. Valid values: OSS, CLOUD_PHONE_LOCAL, and OSSFS_MOUNT.
   * 
   * @example
   * OSS
   */
  sourceType?: string;
  /**
   * @remarks
   * The ownership type of the attachment. Valid values: platform (attachments uploaded and managed by the platform, where DownloadUrl is issued by the system) and user (attachments provided by the caller, echoed as-is without DownloadUrl).
   * 
   * @example
   * platform
   */
  type?: string;
  /**
   * @remarks
   * The address of the attachment. For OSS destinations, it returns oss://bucket/objectKey. For CLOUD_PHONE_LOCAL or OSSFS_MOUNT destinations, it returns the absolute path on the device.
   * 
   * @example
   * oss://aic-task-input-hangzhou/1234567890123456/task-input/req-abc/photo.png
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      bucket: 'Bucket',
      downloadUrl: 'DownloadUrl',
      name: 'Name',
      objectKey: 'ObjectKey',
      sourceType: 'SourceType',
      type: 'Type',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucket: 'string',
      downloadUrl: 'string',
      name: 'string',
      objectKey: 'string',
      sourceType: 'string',
      type: 'string',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAgentTaskResponseBodyTasks extends $dara.Model {
  /**
   * @remarks
   * The ID of the custom agent bound to the task. An empty string is returned if no binding record exists for existing tasks.
   * 
   * @example
   * agt-0hbe4n5gm9uc*****
   */
  agentId?: string;
  /**
   * @remarks
   * The number of task artifacts.
   * 
   * @example
   * 2
   */
  artifactCount?: number;
  /**
   * @remarks
   * The list of uploaded task artifacts.
   */
  artifacts?: DescribeAgentTaskResponseBodyTasksArtifacts[];
  /**
   * @remarks
   * The current status of the task. Valid values:
   * 
   * - PENDING: The task is being created.
   * 
   * - RUNNING: The task is running.
   * 
   * - COMPLETED: The task is completed.
   * 
   * - FAILED: The task failed.
   * 
   * - TIMEOUT: The task execution timed out.
   * 
   * @example
   * COMPLETED
   */
  currentStatus?: string;
  /**
   * @remarks
   * The source of the digest. Valid values:
   * 
   * - PROMPT_AUTO: Automatically generated.
   * 
   * - RESULT_AUTO: Refined from the result.
   * 
   * - USER: Edited by the user.
   * 
   * @example
   * PROMPT_AUTO
   */
  digestSource?: string;
  /**
   * @remarks
   * The reason for the task failure. This field is empty if the task succeeds. It exposes task_info.failed_reason to display failure details to users. Supported only in version 2612W1.
   * 
   * @example
   * Command execution failed
   */
  failedReason?: string;
  /**
   * @remarks
   * The list of task attachments. This list persists after a page refresh. The control plane stores stable references and returns freshly signed download URLs with the attachment role when this field is returned. This field is an empty array if no attachments exist. Supported only in version 2612W1.
   */
  inputFiles?: DescribeAgentTaskResponseBodyTasksInputFiles[];
  /**
   * @remarks
   * The ID of the mobile node.
   * 
   * @example
   * acp-anzzuho371azi44xr
   */
  instanceId?: string;
  /**
   * @remarks
   * The reason for the task status.
   * 
   * @example
   * The task is completed
   */
  reason?: string;
  /**
   * @remarks
   * The time when the task was created, in ISO 8601 format.
   * 
   * @example
   * 2026-04-13T17:42:19Z
   */
  runningAt?: string;
  /**
   * @remarks
   * The number of executed steps.
   * 
   * @example
   * 30
   */
  steps?: string;
  /**
   * @remarks
   * The digest text of the task, with a maximum of 25 characters.
   * 
   * @example
   * Download DingTalk
   */
  taskDigest?: string;
  /**
   * @remarks
   * The time consumed by the task. This field is returned only when CurrentStatus is FAILED or COMPLETED.
   * 
   * @example
   * 50
   */
  taskDuration?: string;
  /**
   * @remarks
   * The globally unique task ID.
   * 
   * @example
   * t-imr0fufqd7cle****
   */
  taskId?: string;
  /**
   * @remarks
   * The task result (desired state) of the node. This field is returned only when CurrentStatus is COMPLETED or FAILED.
   * 
   * @example
   * DingTalk downloaded successfully
   */
  taskResult?: string;
  /**
   * @remarks
   * The user instruction in natural language based on which the agent performs operations.
   * 
   * @example
   * Download DingTalk from the app store
   */
  userPrompt?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'AgentId',
      artifactCount: 'ArtifactCount',
      artifacts: 'Artifacts',
      currentStatus: 'CurrentStatus',
      digestSource: 'DigestSource',
      failedReason: 'FailedReason',
      inputFiles: 'InputFiles',
      instanceId: 'InstanceId',
      reason: 'Reason',
      runningAt: 'RunningAt',
      steps: 'Steps',
      taskDigest: 'TaskDigest',
      taskDuration: 'TaskDuration',
      taskId: 'TaskId',
      taskResult: 'TaskResult',
      userPrompt: 'UserPrompt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      artifactCount: 'number',
      artifacts: { 'type': 'array', 'itemType': DescribeAgentTaskResponseBodyTasksArtifacts },
      currentStatus: 'string',
      digestSource: 'string',
      failedReason: 'string',
      inputFiles: { 'type': 'array', 'itemType': DescribeAgentTaskResponseBodyTasksInputFiles },
      instanceId: 'string',
      reason: 'string',
      runningAt: 'string',
      steps: 'string',
      taskDigest: 'string',
      taskDuration: 'string',
      taskId: 'string',
      taskResult: 'string',
      userPrompt: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.artifacts)) {
      $dara.Model.validateArray(this.artifacts);
    }
    if(Array.isArray(this.inputFiles)) {
      $dara.Model.validateArray(this.inputFiles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAgentTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The API status code.
   * 
   * @example
   * For example, "200" indicates success
   */
  code?: string;
  /**
   * @remarks
   * The number of tasks.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * Success.
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 310A783E-CC46-5452-A8A3-71AE5DB5****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of tasks.
   */
  tasks?: DescribeAgentTaskResponseBodyTasks[];
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      count: 'Count',
      message: 'Message',
      requestId: 'RequestId',
      tasks: 'Tasks',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      count: 'number',
      message: 'string',
      requestId: 'string',
      tasks: { 'type': 'array', 'itemType': DescribeAgentTaskResponseBodyTasks },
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

