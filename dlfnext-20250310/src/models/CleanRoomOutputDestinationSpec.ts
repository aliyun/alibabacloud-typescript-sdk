// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomOutputDestinationSpec extends $dara.Model {
  /**
   * @remarks
   * The ID of the non-shared managed Paimon catalog under the creator account. The ID can be up to 64 characters in length. This parameter is required when destinationType is set to TABLE.
   * 
   * @example
   * clg-paimon-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  /**
   * @remarks
   * The name of the existing non-system database in the destination Paimon catalog. The name can be up to 128 characters in length. This parameter is required when destinationType is set to TABLE.
   * 
   * @example
   * cleanroom_outputs
   */
  databaseName?: string;
  /**
   * @remarks
   * The output destination type. Currently, only TABLE is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE
   */
  destinationType?: string;
  /**
   * @remarks
   * The destination table format. Only PAIMON is supported. Default value: PAIMON.
   * 
   * @example
   * PAIMON
   */
  tableFormat?: string;
  static names(): { [key: string]: string } {
    return {
      catalogId: 'catalogId',
      databaseName: 'databaseName',
      destinationType: 'destinationType',
      tableFormat: 'tableFormat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogId: 'string',
      databaseName: 'string',
      destinationType: 'string',
      tableFormat: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

