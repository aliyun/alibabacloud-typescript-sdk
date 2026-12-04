// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMyFocusResourceRequest extends $dara.Model {
  /**
   * @remarks
   * Filters the results by the specified resource types. If this parameter is omitted, all watched resources of the current caller are queried.
   */
  resTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      resTypes: 'resTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.resTypes)) {
      $dara.Model.validateArray(this.resTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

