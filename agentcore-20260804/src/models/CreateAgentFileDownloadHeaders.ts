// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentFileDownloadHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * The idempotency key for the operation. When retrying a timed-out request, reuse the original key and parameters.
   * 
   * This parameter is required.
   * 
   * @example
   * file-op-01
   */
  idempotencyKey?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      idempotencyKey: 'Idempotency-Key',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      idempotencyKey: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

