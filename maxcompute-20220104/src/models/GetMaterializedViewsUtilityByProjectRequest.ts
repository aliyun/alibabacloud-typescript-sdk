// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMaterializedViewsUtilityByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to calculate cumulative statistics. Valid values:
   * - true: The cumulative value since creation.
   * - false: The value for a single day.
   * Default value: true.
   */
  sinceCreated?: boolean;
  static names(): { [key: string]: string } {
    return {
      sinceCreated: 'sinceCreated',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sinceCreated: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

