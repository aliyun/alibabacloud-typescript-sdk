// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAllNodeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to return the monitoring information of the nodes. Valid values:
   * 
   * - true: Returns the monitoring information. This is the default value.
   * 
   * - false: Does not return the monitoring information.
   * 
   * @example
   * false
   */
  extended?: boolean;
  static names(): { [key: string]: string } {
    return {
      extended: 'extended',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extended: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

