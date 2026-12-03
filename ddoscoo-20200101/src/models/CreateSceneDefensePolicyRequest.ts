// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSceneDefensePolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The time when the policy stops taking effect. Specify the time in the UNIX timestamp format. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1586016000000
   */
  endTime?: number;
  /**
   * @remarks
   * The policy name.
   * 
   * This parameter is required.
   * 
   * @example
   * testpolicy
   */
  name?: string;
  /**
   * @remarks
   * The time when the policy takes effect. Specify the time in the UNIX timestamp format. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1585670400000
   */
  startTime?: number;
  /**
   * @remarks
   * The policy template type. Set the value to **promotion**, which indicates an important activity.
   * 
   * This parameter is required.
   * 
   * @example
   * promotion
   */
  template?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      name: 'Name',
      startTime: 'StartTime',
      template: 'Template',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      name: 'string',
      startTime: 'number',
      template: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

