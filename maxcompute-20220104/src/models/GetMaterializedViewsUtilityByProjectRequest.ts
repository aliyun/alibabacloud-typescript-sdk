// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMaterializedViewsUtilityByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to accumulate statistics. A value of true indicates that the statistics are accumulated since creation. A value of false indicates that the statistics are calculated for a single day. Default value: true.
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

