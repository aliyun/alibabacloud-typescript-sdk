// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetForecastAgentInstanceResponseBodyRootInstances extends $dara.Model {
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
   * The failure message. This field is returned if the creation failed.
   * 
   * @example
   * forecast agent provision failed, id
   */
  failureMessage?: string;
  /**
   * @remarks
   * The image version.
   * 
   * @example
   * xuanwoali69a-80C320G-20250606-slave0527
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
   * The DMS service region. For valid values, see [RegionID parameter description](https://help.aliyun.com/document_detail/198107.html).
   * > Select the region closest to your application.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The filter condition for task running status groups.
   * 
   * @example
   * ON_LINE
   */
  status?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 201806739596800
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

export class GetForecastAgentInstanceResponseBodyRoot extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the budget name already exists.
   * 
   * @example
   * True
   */
  exists?: boolean;
  /**
   * @remarks
   * The instance alias.
   */
  instances?: GetForecastAgentInstanceResponseBodyRootInstances[];
  static names(): { [key: string]: string } {
    return {
      exists: 'Exists',
      instances: 'Instances',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exists: 'boolean',
      instances: { 'type': 'array', 'itemType': GetForecastAgentInstanceResponseBodyRootInstances },
    };
  }

  validate() {
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetForecastAgentInstanceResponseBody extends $dara.Model {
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
   * The error message returned if the request failed.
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
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * The Dify-related information.
   */
  root?: GetForecastAgentInstanceResponseBodyRoot;
  /**
   * @remarks
   * Indicates whether the request was successful.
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
      root: GetForecastAgentInstanceResponseBodyRoot,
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

