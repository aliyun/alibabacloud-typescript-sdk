// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeScheduledTaskExecutionsResponseBodyExecutionsArtifacts extends $dara.Model {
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
   * The presigned OSS download URL.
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
   * The size of the file in bytes.
   * 
   * @example
   * 1024
   */
  size?: number;
  /**
   * @remarks
   * The upload time in ISO-8601 format.
   * 
   * @example
   * 2026-08-05T10:00:00+08:00
   */
  updatedTime?: string;
  static names(): { [key: string]: string } {
    return {
      contentType: 'ContentType',
      downloadUrl: 'DownloadUrl',
      name: 'Name',
      size: 'Size',
      updatedTime: 'UpdatedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentType: 'string',
      downloadUrl: 'string',
      name: 'string',
      size: 'number',
      updatedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeScheduledTaskExecutionsResponseBodyExecutions extends $dara.Model {
  /**
   * @remarks
   * The ID of the agent pinned for the current execution. This value is an empty string for historical records.
   * 
   * @example
   * ag-260612-001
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
  artifacts?: DescribeScheduledTaskExecutionsResponseBodyExecutionsArtifacts[];
  /**
   * @remarks
   * The end time.
   * 
   * @example
   * 2026-06-12T00:05:30
   */
  completedAt?: string;
  /**
   * @remarks
   * The configuration snapshot in JSON format.
   * 
   * @example
   * {"maxSteps":10}
   */
  configSnapshot?: string;
  /**
   * @remarks
   * The execution duration in milliseconds.
   * 
   * @example
   * 330000
   */
  durationMs?: number;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * TaskTimeout
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * task timeout after 600s
   */
  errorMessage?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * acp-axxkuuxahbu1*****
   */
  instanceId?: string;
  /**
   * @remarks
   * The execution output in JSON format.
   * 
   * @example
   * {"result":"ok"}
   */
  output?: string;
  /**
   * @remarks
   * The ID of the scheduled task.
   * 
   * @example
   * sch-260705-agb*****
   */
  scheduledId?: string;
  /**
   * @remarks
   * The ID of the session. Multiple executions within the same session share the context.
   * 
   * @example
   * ses-260612-001
   */
  sessionId?: string;
  /**
   * @remarks
   * The start time.
   * 
   * @example
   * 2026-06-12T00:00:00
   */
  startedAt?: string;
  /**
   * @remarks
   * The execution status.
   * 
   * @example
   * COMPLETED
   */
  status?: string;
  /**
   * @remarks
   * The task digest.
   * 
   * @example
   * Open the album and delete two screenshots
   */
  taskDigest?: string;
  /**
   * @remarks
   * The ID of the scheduled task execution record.
   * 
   * @example
   * t-260703-gby*****
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'AgentId',
      artifactCount: 'ArtifactCount',
      artifacts: 'Artifacts',
      completedAt: 'CompletedAt',
      configSnapshot: 'ConfigSnapshot',
      durationMs: 'DurationMs',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      instanceId: 'InstanceId',
      output: 'Output',
      scheduledId: 'ScheduledId',
      sessionId: 'SessionId',
      startedAt: 'StartedAt',
      status: 'Status',
      taskDigest: 'TaskDigest',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      artifactCount: 'number',
      artifacts: { 'type': 'array', 'itemType': DescribeScheduledTaskExecutionsResponseBodyExecutionsArtifacts },
      completedAt: 'string',
      configSnapshot: 'string',
      durationMs: 'number',
      errorCode: 'string',
      errorMessage: 'string',
      instanceId: 'string',
      output: 'string',
      scheduledId: 'string',
      sessionId: 'string',
      startedAt: 'string',
      status: 'string',
      taskDigest: 'string',
      taskId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.artifacts)) {
      $dara.Model.validateArray(this.artifacts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeScheduledTaskExecutionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code of the API operation.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of task execution records.
   */
  executions?: DescribeScheduledTaskExecutionsResponseBodyExecutions[];
  /**
   * @remarks
   * The maximum number of entries read in the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The message returned by the API operation.
   * 
   * @example
   * Success.
   */
  message?: string;
  /**
   * @remarks
   * The token for the next page.
   * 
   * @example
   * AAAAAV3MpHK1AP0pfERHZN5pu6kU****
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 9A51B1DF-96FF-3BCC-B08C-783161D3****
   */
  requestId?: string;
  /**
   * @remarks
   * The number of entries returned in the current request.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      executions: 'Executions',
      maxResults: 'MaxResults',
      message: 'Message',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      executions: { 'type': 'array', 'itemType': DescribeScheduledTaskExecutionsResponseBodyExecutions },
      maxResults: 'number',
      message: 'string',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.executions)) {
      $dara.Model.validateArray(this.executions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

