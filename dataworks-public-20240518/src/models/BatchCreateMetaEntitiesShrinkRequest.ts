// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchCreateMetaEntitiesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of entities. You can specify up to 5 entities. All entities in the same batch must have the same entityType.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"EntityType":"custom_entity-customer_api","Name":"api_001"}]
   */
  entitiesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      entitiesShrink: 'Entities',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entitiesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

