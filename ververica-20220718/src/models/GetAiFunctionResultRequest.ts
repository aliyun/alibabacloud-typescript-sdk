// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAiFunctionResultRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  dt?: string;
  static names(): { [key: string]: string } {
    return {
      dt: 'dt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

