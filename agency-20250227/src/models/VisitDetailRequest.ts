// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VisitDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The visit ID.
   * 
   * @example
   * 1234
   */
  visitId?: number;
  static names(): { [key: string]: string } {
    return {
      visitId: 'VisitId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      visitId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

