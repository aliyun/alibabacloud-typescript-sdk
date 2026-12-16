// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateModelGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The description. This parameter can be empty and supports up to 1,024 UTF-16 code units.
   * 
   * @example
   * Model group for business integration
   */
  description?: string;
  /**
   * @remarks
   * The group version obtained from the most recent Get operation. A stale version returns Conflict.ModelGroupChanged. Submitting the same expectedVersion, name, description, and modelCardIds retries the Failed or PartiallyFailed configuration for the same version, reuses the operationId, and does not increment the group version. Pending, Running, or Succeeded states are not forcibly reset.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  expectedVersion?: number;
  /**
   * @remarks
   * The actual or logical model identities within the same instance. This parameter can be empty and must not contain duplicate values. Model groups are not accepted as members.
   * 
   * This parameter is required.
   */
  modelCardIds?: string[];
  /**
   * @remarks
   * The unique name within the instance. The name must be 1 to 128 UTF-8 bytes in length after trimming.
   * 
   * This parameter is required.
   * 
   * @example
   * beta-model-group
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      expectedVersion: 'expectedVersion',
      modelCardIds: 'modelCardIds',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      expectedVersion: 'number',
      modelCardIds: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.modelCardIds)) {
      $dara.Model.validateArray(this.modelCardIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

