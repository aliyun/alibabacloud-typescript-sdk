// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisassociateSourceServersRequest extends $dara.Model {
  ownerId?: number;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The IDs of the migration sources to be dissociated from the workgroup. You can specify up to 50 IDs.
   * 
   * This parameter is required.
   */
  sourceId?: string[];
  /**
   * @remarks
   * The workgroup ID.
   * 
   * This parameter is required.
   * 
   * @example
   * w-bp10geepnj916e3d****
   */
  workgroupId?: string;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      sourceId: 'SourceId',
      workgroupId: 'WorkgroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      sourceId: { 'type': 'array', 'itemType': 'string' },
      workgroupId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.sourceId)) {
      $dara.Model.validateArray(this.sourceId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

