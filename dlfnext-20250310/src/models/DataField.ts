// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { FullDataType } from "./FullDataType";


export class DataField extends $dara.Model {
  /**
   * @remarks
   * The description of the table field.
   * 
   * @example
   * description
   */
  description?: string;
  /**
   * @remarks
   * The ID of the table field.
   * 
   * @example
   * 0
   */
  id?: number;
  /**
   * @remarks
   * The name of the table field.
   * 
   * @example
   * order_id
   */
  name?: string;
  /**
   * @remarks
   * The data type of the table field.
   */
  type?: FullDataType;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      id: 'id',
      name: 'name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      id: 'number',
      name: 'string',
      type: FullDataType,
    };
  }

  validate() {
    if(this.type && typeof (this.type as any).validate === 'function') {
      (this.type as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

