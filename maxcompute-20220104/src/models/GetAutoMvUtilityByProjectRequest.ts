// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoMvUtilityByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The start date of the statistical period in the yyyyMMdd format, inclusive.
   * 
   * This parameter is required.
   * 
   * @example
   * 20260101
   */
  from?: string;
  /**
   * @remarks
   * The end date of the statistical period in the yyyyMMdd format, inclusive. This date must not be earlier than the start date.
   * 
   * This parameter is required.
   * 
   * @example
   * 20260107
   */
  to?: string;
  static names(): { [key: string]: string } {
    return {
      from: 'from',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'string',
      to: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

