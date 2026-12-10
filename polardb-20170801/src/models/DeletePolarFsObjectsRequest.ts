// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeletePolarFsObjectsRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * pc-***
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The list of files to be deleted. Parameter value examples:
   * - **Cold Storage Edition** Example directory path to be deleted: test001/
   * - **Cold Storage Edition** Example file path to be deleted: test001/file.txt
   * - **Basic Edition** Example directory path to be deleted: /dir
   * - **Basic Edition** Example file path to be deleted: /dir/file.txt
   * 
   * This parameter is required.
   */
  objectsToDelete?: string[];
  /**
   * @remarks
   * The PolarLakebase instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pfs-2ze0i7*****
   */
  polarFsInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      objectsToDelete: 'ObjectsToDelete',
      polarFsInstanceId: 'PolarFsInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      objectsToDelete: { 'type': 'array', 'itemType': 'string' },
      polarFsInstanceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.objectsToDelete)) {
      $dara.Model.validateArray(this.objectsToDelete);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

