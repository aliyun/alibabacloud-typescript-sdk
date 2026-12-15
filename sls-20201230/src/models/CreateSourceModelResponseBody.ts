// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSourceModelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status of the call result. If the request is accepted, the value is fixed to success. Modeling is an asynchronous process. A return value of success only indicates that the task has been submitted. To check whether the model is ready, call GetSourceModelStatus.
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

