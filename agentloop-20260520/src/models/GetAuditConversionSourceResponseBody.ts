// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAuditConversionSourceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The normalized ID of the transformation object.
   * 
   * This parameter is required.
   * 
   * @example
   * cluster-A
   */
  id?: string;
  /**
   * @remarks
   * Indicates whether the object is included in the transformation list of the current type. Valid values:
   * - true: The object is included.
   * - false: The object is not included. If no audit configuration exists, false is returned. This does not indicate whether the object is online or the task is healthy.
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

