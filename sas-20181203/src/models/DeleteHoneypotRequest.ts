// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteHoneypotRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the honeypot.
   * > You can call the [ListHoneypot](~~ListHoneypot~~) operation to obtain this value.
   * 
   * This parameter is required.
   * 
   * @example
   * 558b5fa40948ebe2171a74757c54dc7e58f761870fa7ee6a105e70947ec82aa9
   */
  honeypotId?: string;
  /**
   * @remarks
   * The language of the request and response messages. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      honeypotId: 'HoneypotId',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      honeypotId: 'string',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

