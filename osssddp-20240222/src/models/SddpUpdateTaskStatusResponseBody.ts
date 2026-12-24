// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpUpdateTaskStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the request. You can use the ID to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the task status has been updated. A value of true indicates that the request was successfully processed.
   */
  updated?: boolean;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      updated: 'Updated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      updated: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

