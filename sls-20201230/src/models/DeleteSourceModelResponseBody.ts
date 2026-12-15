// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSourceModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status of the call result. If the deletion is successful, success is returned. After the model is deleted, the model data of the project is no longer available, but you can recreate it. If no model has been created for the project, this operation returns 404.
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

