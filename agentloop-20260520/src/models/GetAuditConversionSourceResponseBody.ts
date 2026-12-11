// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAuditConversionSourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The normalized ID of the conversion object.
   * 
   * This parameter is required.
   * 
   * @example
   * cluster-A
   */
  id?: string;
  /**
   * @remarks
   * Indicates whether the object is included in the conversion list of the current type. Valid values:
   * - true: Included.
   * - false: Not included. If no audit configuration exists, false is returned. This does not indicate that the object is online or the task is healthy.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  selected?: boolean;
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      selected: 'selected',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      selected: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

