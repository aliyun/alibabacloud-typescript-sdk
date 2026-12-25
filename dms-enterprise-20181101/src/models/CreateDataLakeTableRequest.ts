// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OpenStructDLTableInput } from "./OpenStructDltableInput";


export class CreateDataLakeTableRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the data catalog.
   * 
   * This parameter is required.
   * 
   * @example
   * hive
   */
  catalogName?: string;
  /**
   * @remarks
   * The region of the data lake.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  dataRegion?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * This parameter is required.
   * 
   * @example
   * default
   */
  dbName?: string;
  /**
   * @remarks
   * The table information.
   * 
   * This parameter is required.
   */
  tableInput?: OpenStructDLTableInput;
  /**
   * @remarks
   * The tenant ID.
   * > You can obtain the tenant ID by moving the pointer over the profile picture in the upper-right corner of the DMS console.
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 12****
   */
  workspaceId?: number;
  static names(): { [key: string]: string } {
    return {
      catalogName: 'CatalogName',
      dataRegion: 'DataRegion',
      dbName: 'DbName',
      tableInput: 'TableInput',
      tid: 'Tid',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogName: 'string',
      dataRegion: 'string',
      dbName: 'string',
      tableInput: OpenStructDLTableInput,
      tid: 'number',
      workspaceId: 'number',
    };
  }

  validate() {
    if(this.tableInput && typeof (this.tableInput as any).validate === 'function') {
      (this.tableInput as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

