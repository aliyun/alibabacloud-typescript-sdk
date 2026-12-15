// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateThreadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. You can use this ID to locate the call for troubleshooting.
   * 
   * @example
   * 5B0A6B60BB6EE39764D458B5
   */
  requestId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * thread-tiirv9-irwdoal8t4rm
   */
  threadId?: string;
  /**
   * @remarks
   * The version number of the thread after the update.
   * 
   * @example
   * 4
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      threadId: 'threadId',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      threadId: 'string',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

