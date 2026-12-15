// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSourceModelElementResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status of the operation. A value of success is returned if the deletion succeeds. Deleting a non-existent element also returns success. When an element is deleted, storage links that use it as an endpoint are also deleted. However, other elements that are no longer referenced are not reclaimed.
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

