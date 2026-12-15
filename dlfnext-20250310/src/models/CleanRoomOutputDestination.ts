// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomOutputDestination extends $dara.Model {
  /**
   * @remarks
   * The ID of the managed Paimon catalog under the creator\"s account.
   * 
   * @example
   * clg-paimon-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  /**
   * @remarks
   * The name of the destination Paimon catalog under the creator\"s account.
   * 
   * @example
   * prod_paimon_catalog
   */
  catalogName?: string;
  /**
   * @remarks
   * The ID of the destination Paimon database.
   * 
   * @example
   * db-0123456789abcdef0123456789abcdef
   */
  databaseId?: string;
  /**
   * @remarks
   * The name of the destination Paimon database, which is located in the creator\"s account and is not the system database.
   * 
   * @example
   * cleanroom_outputs
   */
  databaseName?: string;
  /**
   * @remarks
   * The output destination type. Valid values: TABLE.
   * 
   * @example
   * TABLE
   */
  destinationType?: string;
  /**
   * @remarks
   * The result table format. The value is fixed to PAIMON.
   * 
   * @example
   * PAIMON
   */
  tableFormat?: string;
  static names(): { [key: string]: string } {
    return {
      catalogId: 'catalogId',
      catalogName: 'catalogName',
      databaseId: 'databaseId',
      databaseName: 'databaseName',
      destinationType: 'destinationType',
      tableFormat: 'tableFormat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogId: 'string',
      catalogName: 'string',
      databaseId: 'string',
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

