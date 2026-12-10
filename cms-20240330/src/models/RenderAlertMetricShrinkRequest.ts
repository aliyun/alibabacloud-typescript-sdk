// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RenderAlertMetricShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The filter condition values.
   */
  filterValuesShrink?: string;
  /**
   * @remarks
   * The actual values of the parameters. This parameter is required if user input is involved, such as INPUT_PARAM or SELECT_PARAM types. Read-only text parameters of the TEXT_PARAM type do not need to be provided.
   */
  paramValuesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      filterValuesShrink: 'filterValues',
      paramValuesShrink: 'paramValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      filterValuesShrink: 'string',
      paramValuesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

