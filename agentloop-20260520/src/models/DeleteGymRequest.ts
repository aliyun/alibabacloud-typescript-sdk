// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteGymRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to skip the occupancy check before deletion. Default value: false. If there are in-progress tasks or unrestored baselines, a 409 GymInUse error is returned.
   * 
   * @example
   * false
   */
  force?: boolean;
  static names(): { [key: string]: string } {
    return {
      force: 'force',
    };
  }

  static types(): { [key: string]: any } {
    return {
      force: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

