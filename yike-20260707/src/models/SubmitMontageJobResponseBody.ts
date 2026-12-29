// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitMontageJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the remix parent task.
   * 
   * @example
   * montage_7a91****b5c6
   */
  jobId?: string;
  /**
   * @remarks
   * The editing project ID.
   * 
   * @example
   * 6f2d****42aa
   */
  projectId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * E4C3****52F3
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the remix task.
   * 
   * @example
   * Queued
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      projectId: 'ProjectId',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      projectId: 'string',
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

