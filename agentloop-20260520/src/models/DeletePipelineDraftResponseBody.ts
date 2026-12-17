// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeletePipelineDraftResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether a record was actually deleted. A value of true indicates that the record was deleted. A value of false indicates that the draft did not originally exist.
   * 
   * @example
   * true
   */
  deleted?: boolean;
  /**
   * @remarks
   * The request ID used to trace the call.
   * 
   * @example
   * 9ACFB10A-1B2C-4D4E-8F60-0123456789AB
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      deleted: 'deleted',
      requestId: 'requestId',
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

