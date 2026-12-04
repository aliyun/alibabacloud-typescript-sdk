// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMyFocusResourceShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Filters the results by the specified resource types. If this parameter is omitted, all watched resources of the current caller are queried.
   */
  resTypesShrink?: string;
  static names(): { [key: string]: string } {
    return {
      resTypesShrink: 'resTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resTypesShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

