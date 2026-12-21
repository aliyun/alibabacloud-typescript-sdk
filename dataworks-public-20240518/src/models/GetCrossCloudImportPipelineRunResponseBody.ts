// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCrossCloudImportPipelineRunResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * DeploymentFailed
   */
  errorCode?: string;
  /**
   * @remarks
   * The reason for the failure.
   * 
   * @example
   * Deployment failed
   */
  errorMessage?: string;
  /**
   * @remarks
   * The ID of the import process in the destination workspace.
   * 
   * @example
   * d4ac6c7f-bd3a-42a9-8ed1-c17efa3ef656
   */
  importPipelineRunId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * req-cross-cloud
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the release process at the destination.
   * 
   * @example
   * Success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      importPipelineRunId: 'ImportPipelineRunId',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      importPipelineRunId: 'string',
      requestId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCrossCloudImportPipelineRunResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business response.
   */
  data?: GetCrossCloudImportPipelineRunResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * req-cross-cloud
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetCrossCloudImportPipelineRunResponseBodyData,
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

