// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckMaxYearOfServerLockResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of years for which the domain name can be purchased.
   * 
   * @example
   * 10
   */
  maxYear?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9DFCF6F8-243C-****-8035-4B12FEFD7D48
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      maxYear: 'MaxYear',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxYear: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

