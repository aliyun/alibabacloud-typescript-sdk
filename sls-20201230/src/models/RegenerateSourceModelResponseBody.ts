// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RegenerateSourceModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status of the operation. If the request is accepted, success is returned. Regeneration is an asynchronous process. A success response only indicates that the task has been submitted. To check whether the model is ready, call GetSourceModelStatus.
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

