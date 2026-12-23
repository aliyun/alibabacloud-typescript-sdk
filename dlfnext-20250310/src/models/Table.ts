// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IcebergTableMetadata } from "./IcebergTableMetadata";
import { Schema } from "./Schema";


export class Table extends $dara.Model {
  /**
   * @remarks
   * The time when the table was created.
   */
  createdAt?: number;
  /**
   * @remarks
   * The user who created the table.
   */
  createdBy?: string;
  icebergTableMetadata?: IcebergTableMetadata;
  /**
   * @remarks
   * The UUID of the table.
   */
  id?: string;
  /**
   * @remarks
   * Indicates whether the table is an external table.
   */
  isExternal?: boolean;
  /**
   * @remarks
   * The name of the table.
   */
  name?: string;
  /**
   * @remarks
   * The owner of the table.
   */
  owner?: string;
  /**
   * @remarks
   * The path of the table.
   */
  path?: string;
  /**
   * @remarks
   * The table schema.
   */
  schema?: Schema;
  /**
   * @remarks
   * The ID of the table schema.
   */
  schemaId?: number;
  status?: string;
  storageAction?: string;
  storageActionParams?: { [key: string]: string };
  storageActionTimestamp?: number;
  storageClass?: string;
  storageRefreshStatus?: string;
  type?: string;
  /**
   * @remarks
   * The time when the table was last updated.
   */
  updatedAt?: number;
  /**
   * @remarks
   * The user who last updated the table.
   */
  updatedBy?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      icebergTableMetadata: 'icebergTableMetadata',
      id: 'id',
      isExternal: 'isExternal',
      name: 'name',
      owner: 'owner',
      path: 'path',
      schema: 'schema',
      schemaId: 'schemaId',
      status: 'status',
      storageAction: 'storageAction',
      storageActionParams: 'storageActionParams',
      storageActionTimestamp: 'storageActionTimestamp',
      storageClass: 'storageClass',
      storageRefreshStatus: 'storageRefreshStatus',
      type: 'type',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      createdBy: 'string',
      icebergTableMetadata: IcebergTableMetadata,
      id: 'string',
      isExternal: 'boolean',
      name: 'string',
      owner: 'string',
      path: 'string',
      schema: Schema,
      schemaId: 'number',
      status: 'string',
      storageAction: 'string',
      storageActionParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      storageActionTimestamp: 'number',
      storageClass: 'string',
      storageRefreshStatus: 'string',
      type: 'string',
      updatedAt: 'number',
      updatedBy: 'string',
    };
  }

  validate() {
    if(this.icebergTableMetadata && typeof (this.icebergTableMetadata as any).validate === 'function') {
      (this.icebergTableMetadata as any).validate();
    }
    if(this.schema && typeof (this.schema as any).validate === 'function') {
      (this.schema as any).validate();
    }
    if(this.storageActionParams) {
      $dara.Model.validateMap(this.storageActionParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

