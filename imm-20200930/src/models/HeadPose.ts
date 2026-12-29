// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class HeadPose extends $dara.Model {
  /**
   * @remarks
   * The pitch angle of the face. Valid values range from -180 to 180 degrees. The recommended reliable range is -30 to 30 degrees.
   * 
   * @example
   * 18.385589599609375
   */
  pitch?: number;
  /**
   * @remarks
   * The roll angle. Valid values range from -180 to 180 degrees. The recommended reliable range is -45 to 45 degrees.
   * 
   * @example
   * 4.204030513763428
   */
  roll?: number;
  /**
   * @remarks
   * The yaw angle of the face. Valid values range from -180 to 180 degrees. The recommended reliable range is -80 to 80 degrees.
   * 
   * @example
   * 2.4945924282073975
   */
  yaw?: number;
  static names(): { [key: string]: string } {
    return {
      pitch: 'Pitch',
      roll: 'Roll',
      yaw: 'Yaw',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pitch: 'number',
      roll: 'number',
      yaw: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

