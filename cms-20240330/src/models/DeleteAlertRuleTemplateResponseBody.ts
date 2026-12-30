// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAlertRuleTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The primary key ID of the custom alert rule template passed in the deletion request.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * d9dbe3d6-d0af-4e69-8418-2a73bf4efb83
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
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

