// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoClusterUtilityRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the scope of benefit statistics. Valid values:
   * - true: Retrieves the cumulative benefits since clustering was applied.
   * - false: Retrieves the daily benefits from the latest batch of data.
   * Default value: false.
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

