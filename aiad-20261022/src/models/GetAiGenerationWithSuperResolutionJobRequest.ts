// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAiGenerationWithSuperResolutionJobRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the task returned by calling SubmitAiGenerationWithSuperResolutionJob. The ID must be 1 to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * agsr_548b051341e04d39833554ff55f0fceb
   */
  jobId?: string;
  /**
   * @remarks
   * The ID of the team to which the query scope belongs. Only teams under the current account are supported. If this parameter is omitted, the default team is used.
   * 
   * @example
   * 1234567890123456_default
   */
  teamId?: string;
  /**
   * @remarks
   * The prompt language used when a request error occurs. Valid values: zh-CN (Simplified Chinese) and en-US (English). Default value: zh-CN. The ErrorMessage returned when a task fails is in English.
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

