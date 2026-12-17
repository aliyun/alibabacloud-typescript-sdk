// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoAutoFlipJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the accepted job. A returned ID does not indicate that processing is complete. Query the result by using the Get or List operation.
   * 
   * This parameter is required.
   * 
   * @example
   * vaf_1e513a549c2e45d1abfd1c1493f524a0
   */
  jobId?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * 88DA9D85-2BEE-57D2-896D-3D201B4F34DC
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. The value is true if the request is successful.
   * 
   * This parameter is required.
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

