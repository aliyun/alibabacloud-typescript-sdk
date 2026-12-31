// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePipelineIncrementallyResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The server host information that processes the current request. This parameter may not be returned when you only move the directory.
   * 
   * @example
   * worker-01 (192.0.2.10)
   */
  hostMachine?: string;
  /**
   * @remarks
   * The scheduling node ID corresponding to the task.
   * 
   * @example
   * n_12345
   */
  nodeId?: string;
  /**
   * @remarks
   * The pipeline ID of the task.
   * 
   * @example
   * 12345
   */
  pipelineId?: number;
  /**
   * @remarks
   * The ID of the submission record to be published. This parameter is returned when a dual-environment project is successfully submitted and the submission details are obtained. This parameter is not returned when you only save the draft, only move the directory, or submit a BASIC project.
   * 
   * @example
   * 34567
   */
  submitId?: number;
  /**
   * @remarks
   * The version number in the submission details, which is of the string type. This parameter is not returned when you only save the draft, only move the directory, or submit a BASIC project. If you need an integer version number for comparison, you can call ListPipelineVersions to obtain it.
   * 
   * @example
   * 8
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      hostMachine: 'HostMachine',
      nodeId: 'NodeId',
      pipelineId: 'PipelineId',
      submitId: 'SubmitId',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hostMachine: 'string',
      nodeId: 'string',
      pipelineId: 'number',
      submitId: 'number',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdatePipelineIncrementallyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The backend response code.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The pipeline update result.
   */
  data?: UpdatePipelineIncrementallyResponseBodyData;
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
   * The error message returned when the request fails.
   * 
   * @example
   * Invalid parameter
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 82E78D6B-AA8F-1FEF-8AA3-5C9DA2A79140
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: UpdatePipelineIncrementallyResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

