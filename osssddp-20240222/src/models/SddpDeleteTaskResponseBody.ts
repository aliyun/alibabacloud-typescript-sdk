// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpDeleteTaskResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the deletion request is processed. A value of true indicates that the corresponding task is deleted or did not exist.
   */
  deleted?: boolean;
  /**
   * @remarks
   * The unique ID of the request. You can use this ID to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      deleted: 'Deleted',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deleted: 'boolean',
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

