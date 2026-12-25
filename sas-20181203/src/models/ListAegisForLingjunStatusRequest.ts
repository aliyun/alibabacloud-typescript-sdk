// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAegisForLingjunStatusRequest extends $dara.Model {
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of UUIDs that uniquely identify Lingjun bare metal instances.
   * 
   * This parameter is required. If this parameter is not provided, the service returns an HTTP 400 fault with the error message "illegal parameter, param is uuids".
   */
  uuids?: string[];
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      uuids: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.uuids)) {
      $dara.Model.validateArray(this.uuids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

