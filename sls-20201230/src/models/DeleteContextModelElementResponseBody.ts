// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteContextModelElementResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status of the operation. The value success is returned when the deletion is successful. Deleting a non-existent element also returns success.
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

