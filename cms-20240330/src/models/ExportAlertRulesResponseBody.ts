// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExportAlertRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of exported alert rules. Each element is a JSON object that represents a rule. If no rules are found, an empty array is returned.
   */
  data?: any[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 8d79aa18-21f9-4ff5-a6ec-ca4fd88cb718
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
      data: { 'type': 'array', 'itemType': 'any' },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

