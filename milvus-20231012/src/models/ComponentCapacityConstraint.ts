// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ComponentCapacityConstraint extends $dara.Model {
  /**
   * @remarks
   * The component type.
   * 
   * @example
   * query
   */
  componentType?: string;
  /**
   * @remarks
   * The maximum capacity allowed for the component.
   * 
   * @example
   * 6
   */
  maxCapacity?: number;
  /**
   * @remarks
   * The minimum capacity allowed for the component.
   * 
   * @example
   * 2
   */
  minCapacity?: number;
  static names(): { [key: string]: string } {
    return {
      componentType: 'componentType',
      maxCapacity: 'maxCapacity',
      minCapacity: 'minCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      componentType: 'string',
      maxCapacity: 'number',
      minCapacity: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

