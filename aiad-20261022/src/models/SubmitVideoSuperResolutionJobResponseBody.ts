// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoSuperResolutionJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the accepted task. You can use this ID to call GetVideoSuperResolutionJob to query the processing result.
   * 
   * This parameter is required.
   * 
   * @example
   * vsr_6219895b81ce472a93d28a7466ffa24e
   */
  jobId?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * 2DD31858-D49A-5BBE-ABE6-D220ADF7B36C
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. The value is true if the request is successful.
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

