// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVideoRemakeRenderJobRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The job ID returned by SubmitVideoRemakeRenderJob.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef
   */
  jobId?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

