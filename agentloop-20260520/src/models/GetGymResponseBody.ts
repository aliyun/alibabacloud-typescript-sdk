// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Gym } from "./Gym";


export class GetGymResponseBody extends $dara.Model {
  /**
   * @remarks
   * The gym details. The asset snapshot content is returned based on the value of the includeAssets parameter.
   */
  gym?: Gym;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9ACFB10A-1B2C-4D4E-8F6A-7B8C9D0E1F2A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      gym: 'gym',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gym: Gym,
      requestId: 'string',
    };
  }

  validate() {
    if(this.gym && typeof (this.gym as any).validate === 'function') {
      (this.gym as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

