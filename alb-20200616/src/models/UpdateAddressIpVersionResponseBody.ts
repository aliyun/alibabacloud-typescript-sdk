// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAddressIpVersionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the asynchronous change task. This parameter is returned after an actual change is submitted and can be used to query the task status. If the target version is the same as the current version, no asynchronous task ID is returned.
   * 
   * @example
   * 2829a2c0-47e3-4b52-bed7-ae41c0******
   */
  jobId?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0D******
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

