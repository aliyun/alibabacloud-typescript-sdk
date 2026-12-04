// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetTableStorageTierRequestBody extends $dara.Model {
  /**
   * @remarks
   * The partition expression, in the format of ds=20240101/region=cn. If this parameter is not specified, the operation is performed at the table level.
   * 
   * @example
   * ds=20261123/region=cn
   */
  partitionSpec?: string;
  /**
   * @remarks
   * The name of the schema. If this parameter is not specified, the default schema is used.
   * 
   * @example
   * sales
   */
  schemaName?: string;
  /**
   * @remarks
   * The target storage tier.
   * 
   * @example
   * lowfrequency
   */
  storageTier?: string;
  /**
   * @remarks
   * The name of the table.
   * 
   * @example
   * order_detail
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      partitionSpec: 'partitionSpec',
      schemaName: 'schemaName',
      storageTier: 'storageTier',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      partitionSpec: 'string',
      schemaName: 'string',
      storageTier: 'string',
      tableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SetTableStorageTierRequest extends $dara.Model {
  /**
   * @remarks
   * The list of tables or partitions for which to set the storage tiers.
   */
  body?: SetTableStorageTierRequestBody[];
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: { 'type': 'array', 'itemType': SetTableStorageTierRequestBody },
    };
  }

  validate() {
    if(Array.isArray(this.body)) {
      $dara.Model.validateArray(this.body);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

