// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVideoAutoFlipJobRequest extends $dara.Model {
  /**
   * @remarks
   * The task ID returned by the Submit operation. The ID cannot be empty or contain control characters. It must be 1 to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * vaf_1e513a549c2e45d1abfd1c1493f524a0
   */
  jobId?: string;
  /**
   * @remarks
   * The optional language for displaying error messages, such as zh-CN or en-US. This parameter only affects the displayed text and does not change the error code or task status.
   * 
   * @example
   * zh-CN
   */
  yikeLang?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      yikeLang: 'YikeLang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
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

