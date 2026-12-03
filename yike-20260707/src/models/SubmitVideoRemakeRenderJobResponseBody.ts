// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoRemakeRenderJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the unified video remake task. You can use GetVideoRemakeRenderJob to query the progress and obtain the final video.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef
   */
  jobId?: string;
  /**
   * @remarks
   * The tracking identifier for this submission request.
   * 
   * @example
   * 12345678-1234-4321-ABCD-123456789012
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

