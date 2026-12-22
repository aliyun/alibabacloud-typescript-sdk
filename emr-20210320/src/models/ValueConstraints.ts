// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValueConstraints extends $dara.Model {
  /**
   * @remarks
   * The default value.
   * 
   * @example
   * 1
   */
  defaultValue?: number;
  /**
   * @remarks
   * The end value.
   * 
   * @example
   * 5000
   */
  end?: number;
  /**
   * @remarks
   * The start value.
   * 
   * @example
   * 0
   */
  start?: number;
  /**
   * @remarks
   * The step size.
   * 
   * @example
   * 1
   */
  step?: number;
  /**
   * @remarks
   * The value constraint type.
   * 
   * @example
   * STEP
   */
  type?: string;
  /**
   * @remarks
   * The enumeration values.
   * 
   * @example
   * [1]
   */
  values?: number[];
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'DefaultValue',
      end: 'End',
      start: 'Start',
      step: 'Step',
      type: 'Type',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'number',
      end: 'number',
      start: 'number',
      step: 'number',
      type: 'string',
      values: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

