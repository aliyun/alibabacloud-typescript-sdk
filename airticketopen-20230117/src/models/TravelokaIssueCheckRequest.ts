// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TravelokaIssueCheckRequest extends $dara.Model {
  /**
   * @example
   * U1
   */
  uniqueId?: string;
  static names(): { [key: string]: string } {
    return {
      uniqueId: 'uniqueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      uniqueId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

