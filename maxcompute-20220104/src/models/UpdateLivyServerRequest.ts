// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateLivyServerRequest extends $dara.Model {
  /**
   * @remarks
   * The failure cause recorded when the target state is Failed.
   * 
   * @example
   * Livy server startup failed.
   */
  errMsg?: string;
  /**
   * @remarks
   * The target state. Terminated indicates stopping the server, Restarting indicates restarting the server, and Failed indicates marking the server as failed. Only servers in the Terminated or Failed state can be restarted.
   * 
   * @example
   * Terminated
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      errMsg: 'errMsg',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errMsg: 'string',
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

