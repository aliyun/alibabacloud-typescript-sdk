// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RestartJobRequest extends $dara.Model {
  /**
   * @remarks
   * The job ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dlc-20210126170216-mtl37ge7gkvdz
   */
  jobId?: string;
  /**
   * @remarks
   * The reason for the restart.
   * 
   * @example
   * Suspected node failure, manual restart
   */
  reason?: string;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      reason: 'Reason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      reason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

