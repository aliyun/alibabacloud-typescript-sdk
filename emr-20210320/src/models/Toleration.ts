// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Toleration extends $dara.Model {
  /**
   * @remarks
   * The node taint effect to tolerate. For example, NoSchedule indicates that new pods that do not tolerate this taint are not scheduled to the node.
   * 
   * @example
   * NoSchedule
   */
  effect?: string;
  /**
   * @remarks
   * The key that matches the node taint.
   * 
   * @example
   * dedicated
   */
  key?: string;
  /**
   * @remarks
   * The matching method for the key and value. For example, Equal indicates matching by key and value.
   * 
   * @example
   * Equal
   */
  operator?: string;
  /**
   * @remarks
   * The value that matches the node taint.
   * 
   * @example
   * stateful
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      effect: 'Effect',
      key: 'Key',
      operator: 'Operator',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      effect: 'string',
      key: 'string',
      operator: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

