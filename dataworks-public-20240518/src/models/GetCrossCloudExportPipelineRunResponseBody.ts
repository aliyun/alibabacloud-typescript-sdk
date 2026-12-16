// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCrossCloudExportPipelineRunResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The HTTPS download URL for the deployment package. The URL is valid for 1 hour and grants read access only to this package. After expiration, query the same export run ID again.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/package.zip
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The error code returned when the task fails.
   * 
   * @example
   * DeploymentFailed
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the task fails.
   * 
   * @example
   * Deployment failed
   */
  errorMessage?: string;
  /**
   * @remarks
   * The ID of the export run in the source workspace.
   * 
   * @example
   * 91bcd889-589a-4b97-94d0-5ec2c204b47c
   */
  exportPipelineRunId?: string;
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
   * The status of the export task.
   * 
   * @example
   * Success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'DownloadUrl',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      exportPipelineRunId: 'ExportPipelineRunId',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      exportPipelineRunId: 'string',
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

export class GetCrossCloudExportPipelineRunResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business response.
   */
  data?: GetCrossCloudExportPipelineRunResponseBodyData;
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
      data: GetCrossCloudExportPipelineRunResponseBodyData,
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

