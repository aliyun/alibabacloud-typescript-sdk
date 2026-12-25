// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInventoryFileUploadSignatureRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token for the upload directory. You can pass an inventory task draft ID or a client-generated UUID. If not specified, the server generates a random directory.
   * 
   * @example
   * inventory-draft-20260613
   */
  jobToken?: string;
  static names(): { [key: string]: string } {
    return {
      jobToken: 'JobToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

