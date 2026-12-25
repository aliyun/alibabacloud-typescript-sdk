// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { DownloadControlMatchExpressionCondition } from "./DownloadControlMatchExpressionCondition";


export class DownloadControlMatchExpression extends $dara.Model {
  conditions?: DownloadControlMatchExpressionCondition[];
  formula?: string;
  static names(): { [key: string]: string } {
    return {
      conditions: 'Conditions',
      formula: 'Formula',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditions: { 'type': 'array', 'itemType': DownloadControlMatchExpressionCondition },
      formula: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conditions)) {
      $dara.Model.validateArray(this.conditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

