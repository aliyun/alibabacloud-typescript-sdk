// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAiGenerationWithSuperResolutionJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the accepted job, which is used to query the progress and results.
   * 
   * This parameter is required.
   * 
   * @example
   * agsr_548b051341e04d39833554ff55f0fceb
   */
  jobId?: string;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * 6D3E1B7C-E307-5C00-A184-DFD5BC0EA564
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. To view the execution result of the job, check the job status.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

