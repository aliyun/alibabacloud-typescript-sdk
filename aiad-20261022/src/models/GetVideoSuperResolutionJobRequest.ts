// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVideoSuperResolutionJobRequest extends $dara.Model {
  /**
   * @remarks
   * The job ID returned by calling SubmitVideoSuperResolutionJob. The value must be 1 to 64 characters in length and cannot be empty or contain control characters.
   * 
   * This parameter is required.
   * 
   * @example
   * vsr_6219895b81ce472a93d28a7466ffa24e
   */
  jobId?: string;
  /**
   * @remarks
   * The ID of the team to which the query scope belongs. Only the default team of the current account is supported. If this parameter is not specified, the default team is used.
   * 
   * @example
   * 1234567890123456_default
   */
  teamId?: string;
  /**
   * @remarks
   * The optional language for displaying error messages, such as zh-CN and en-US. This parameter only affects the displayed text and does not change the error code or job status.
   * 
   * @example
   * zh-CN
   */
  yikeLang?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      teamId: 'TeamId',
      yikeLang: 'YikeLang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      teamId: 'string',
      yikeLang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

