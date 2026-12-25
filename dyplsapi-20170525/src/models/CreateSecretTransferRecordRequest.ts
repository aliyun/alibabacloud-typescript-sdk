// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSecretTransferRecordRequest extends $dara.Model {
  /**
   * @remarks
   * The key of the new number pool after migration.
   * 
   * @example
   * FC111111
   */
  lastPartnerKey?: string;
  /**
   * @remarks
   * The numbers to migrate. You can specify a single number or multiple numbers. A maximum of 500 numbers can be migrated at a time. Separate multiple numbers with line breaks.
   * 
   * @example
   * 198xxxxxxxx
   * 138xxxxxxx
   */
  numberList?: string;
  /**
   * @remarks
   * The key of the original number pool to be migrated.
   * 
   * @example
   * FC123456
   */
  originPartnerKey?: string;
  static names(): { [key: string]: string } {
    return {
      lastPartnerKey: 'LastPartnerKey',
      numberList: 'NumberList',
      originPartnerKey: 'OriginPartnerKey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lastPartnerKey: 'string',
      numberList: 'string',
      originPartnerKey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

