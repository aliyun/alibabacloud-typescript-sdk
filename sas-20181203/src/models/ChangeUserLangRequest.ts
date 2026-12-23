// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeUserLangRequest extends $dara.Model {
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Sets the language. Valid values:
   * 
   * - zh: Chinese.
   * - en: English.
   * 
   * @example
   * zh
   */
  userLang?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      userLang: 'UserLang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      userLang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

