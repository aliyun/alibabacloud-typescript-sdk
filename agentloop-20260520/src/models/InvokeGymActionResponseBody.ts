// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Gym } from "./Gym";


export class InvokeGymActionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the accepted gym action.
   * 
   * @example
   * smoke
   */
  action?: string;
  /**
   * @remarks
   * The snapshot of the gym resource after the action is accepted. The assets are omitted.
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
  /**
   * @remarks
   * The trigger ID of the current action. You can use this ID to query the execution result in the gym.actions list of the GetGym response.
   * 
   * @example
   * smoke-001
   */
  triggerId?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      gym: 'gym',
      requestId: 'requestId',
      triggerId: 'triggerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      gym: Gym,
      requestId: 'string',
      triggerId: 'string',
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

