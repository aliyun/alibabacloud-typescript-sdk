// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpModifyTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the successfully modified identification task.
   * 
   * @example
   * 452801
   */
  content?: number;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'number',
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

