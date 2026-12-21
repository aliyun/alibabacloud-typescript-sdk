// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckAiAnalysisRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * > You can call the [ListCheckItemWarningSummary](~~ListCheckItemWarningSummary~~) operation to obtain this parameter. This parameter is not required when Types includes only recommendation.
   * 
   * @example
   * 76
   */
  checkId?: number;
  /**
   * @remarks
   * The list of analysis types. If this parameter is not specified or is left empty, all types are returned.
   */
  types?: string[];
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      types: 'Types',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      types: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

