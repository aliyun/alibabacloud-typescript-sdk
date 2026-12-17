// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteOptimizationProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the deletion operation is completed.
   * 
   * @example
   * true
   */
  deleted?: boolean;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9ACFB10A-1B2C-3D4E-5F6A-7B8C9D0E1F2A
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

