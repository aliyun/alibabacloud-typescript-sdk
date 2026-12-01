// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WriteEntityPortraitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The cognitive dimension identifier.
   * 
   * @example
   * infrastructure
   */
  dimension?: string;
  /**
   * @remarks
   * The material type.
   * 
   * @example
   * inspection
   */
  kind?: string;
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * prod-cn-beijing
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      dimension: 'dimension',
      kind: 'kind',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimension: 'string',
      kind: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

