// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { StopJobRequestBody } from "./StopJobRequestBody";


export class StopLatestJobRequest extends $dara.Model {
  /**
   * @remarks
   * The parameters for stopping the instance.
   * 
   * This parameter is required.
   */
  body?: StopJobRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: StopJobRequestBody,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

