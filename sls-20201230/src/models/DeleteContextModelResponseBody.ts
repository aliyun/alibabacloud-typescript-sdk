// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteContextModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status of the call result. If the deletion succeeds, success is returned. After the model is deleted, the model name can be reused for creation.
   * 
   * @example
   * success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

