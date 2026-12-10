// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMaterializedViewsUtilityRequest extends $dara.Model {
  /**
   * @remarks
   * The statistical scope. A value of true indicates the cumulative benefits up to the latest statistics date. A value of false indicates the benefits of the previous day. Default value: true.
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

