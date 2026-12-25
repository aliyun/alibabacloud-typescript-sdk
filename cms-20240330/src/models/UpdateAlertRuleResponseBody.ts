// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAlertRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of updated rules.
   * 
   * @example
   * 6
   */
  data?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 51B6A3E8-EA9E-5143-BE11-8E5F83474C95
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'number',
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

