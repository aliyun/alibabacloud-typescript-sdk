// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoClusterUtilityRequest extends $dara.Model {
  /**
   * @remarks
   * The scope of benefit statistics. A value of false indicates that the daily benefits from the latest batch of data are retrieved. A value of true indicates that the cumulative benefits since clustering was applied are retrieved. Default value: false.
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

