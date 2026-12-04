// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAutoMvDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The schema to which the view belongs. Default value: default. This parameter is not used for filtering because the current detail query matches by project and name.
   * 
   * @example
   * default
   */
  schema?: string;
  static names(): { [key: string]: string } {
    return {
      schema: 'schema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      schema: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

