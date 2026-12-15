// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateThreadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request, which is used to locate the call during troubleshooting.
   * 
   * @example
   * 5B0A6B60BB6EE39764D458B5
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the newly created thread. It is used when you initiate a conversation by calling CreateChat, or when you query, modify, or delete the thread.
   * 
   * @example
   * thread-tiirv9-irwdoal8t4rm
   */
  threadId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      threadId: 'threadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      threadId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

