// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateForecastAgentResponseBodyRoot extends $dara.Model {
  /**
   * @remarks
   * The current step number of the task.
   * 
   * @example
   * PRE_CHECK
   */
  currentStep?: string;
  /**
   * @remarks
   * The failure message. This field is returned when the creation fails.
   * 
   * @example
   * missing parameter: aliyunParentUid
   */
  failureMessage?: string;
  /**
   * @remarks
   * The image version.
   * 
   * > If you specify an instance ID (`InstanceId`) and the image of the instance is an Alibaba Cloud Marketplace image or a custom image created from an Alibaba Cloud Marketplace image, this parameter must be the same as the `ImageVersion` of the current instance image or left empty.
   * 
   * @example
   * 3.5.3.925
   */
  imageVersion?: string;
  /**
   * @remarks
   * The unique identifier of the database backup client on the destination server for restoration.
   * >You can call the [DescribeUniBackupDatabase](~~DescribeUniBackupDatabase~~) operation to obtain this parameter.
   * 
   * @example
   * ***
   */
  instanceUuid?: string;
  /**
   * @remarks
   * The service region of DMS used to invoke this operation. For valid values, see [RegionID parameter description](https://help.aliyun.com/document_detail/198107.html).
   * > Select the region closest to your application.
   * 
   * @example
   * cn-chengdu
   */
  regionId?: string;
  /**
   * @remarks
   * The status of the Dify instance. Valid values: DEPLOYED (running) and unconfigured.
   * 
   * @example
   * DEPLOYED
   */
  status?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * t-0002kwya4y5ydqvuof6b
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      currentStep: 'CurrentStep',
      failureMessage: 'FailureMessage',
      imageVersion: 'ImageVersion',
      instanceUuid: 'InstanceUuid',
      regionId: 'RegionId',
      status: 'Status',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentStep: 'string',
      failureMessage: 'string',
      imageVersion: 'string',
      instanceUuid: 'string',
      regionId: 'string',
      status: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateForecastAgentResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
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
   * The error message returned when the request failed.
   * 
   * @example
   * UnknownError
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 427688B8-ADFB-4C4E-9D45-EF5C1FD6****
   */
  requestId?: string;
  /**
   * @remarks
   * The Dify-related information.
   */
  root?: CreateForecastAgentResponseBodyRoot;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      root: 'Root',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      root: CreateForecastAgentResponseBodyRoot,
      success: 'boolean',
    };
  }

  validate() {
    if(this.root && typeof (this.root as any).validate === 'function') {
      (this.root as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

