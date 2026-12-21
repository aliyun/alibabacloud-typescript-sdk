// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVideoTaskResultResponseBodyVideos extends $dara.Model {
  /**
   * @remarks
   * The OSS object key of the generated video.
   * 
   * @example
   * ai_deep_sign/1192853035118460/image-generation/2026/06/25/024d6974-1b14-4741-8919-9d02b7e3901b.mp4
   */
  objectKey?: string;
  /**
   * @remarks
   * The presigned download URL for the video stored in OSS after C2PA signing.
   * 
   * @example
   * http://duguang-database-public.oss-cn-hangzhou.aliyuncs.com/cosmetic_plicense_init/024d6974-1b14-4741-8919-9d02b7e3901b.mp4
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      objectKey: 'ObjectKey',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectKey: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVideoTaskResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * **The business error code.** "OK" is returned if the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The reason for the failure. This parameter is returned only when the task status is failed.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * The node status. Valid values: running, succeeded, and failed. Poll the node status at a polling interval of no less than 5 seconds.
   * 
   * @example
   * succeeded
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * f47ac10b-58cc-4372-a567-0e02b2c3d479
   */
  taskId?: string;
  /**
   * @remarks
   * The list of video information.
   */
  videos?: GetVideoTaskResultResponseBodyVideos[];
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
      taskId: 'TaskId',
      videos: 'Videos',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      status: 'string',
      success: 'boolean',
      taskId: 'string',
      videos: { 'type': 'array', 'itemType': GetVideoTaskResultResponseBodyVideos },
    };
  }

  validate() {
    if(Array.isArray(this.videos)) {
      $dara.Model.validateArray(this.videos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

